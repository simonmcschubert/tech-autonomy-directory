// Checks that a quote given by a research agent really appears on the cited page.
//
// A fact can only be published when its quote is found here. The check is
// deterministic code, not an AI judgement: fetch the page (plain HTTP first, a
// headless-browser render as fallback for script-heavy pages, text extraction
// for PDFs), normalise text, and look for the quote. Agents may shorten a quote
// with an ellipsis; every part of at least MIN_SEGMENT_WORDS words must match.
const crypto = require("crypto");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFile } = require("child_process");

const MIN_SEGMENT_WORDS = 3;
// A shorter segment still counts when it is long enough to be specific (a URL or email address).
const MIN_SEGMENT_CHARS = 24;
const USER_AGENT = "TechAutonomyFactCheck/2.0 (+https://tech-autonomy.eu/method/)";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "-", mdash: "-", rsquo: "'", lsquo: "'", rdquo: '"', ldquo: '"', hellip: "...", shy: "" };

function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (match, name) => (name.toLowerCase() in ENTITIES ? ENTITIES[name.toLowerCase()] : match));
}

function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<br\s*\/?>|<\/(p|div|li|h[1-6]|tr|td|th|section|article)>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  );
}

function normalize(text) {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[‘’‚‛′`´]/g, "'")
    .replace(/[“”„‟″]/g, '"')
    .replace(/[‐-―−]/g, "-")
    .replace(/­/g, "")
    .replace(/\s+/g, " ")
    // Inline markup leaves spaces around punctuation ("Starter , Pro"): drop them.
    .replace(/ ([,.;:!?%)\]])/g, "$1")
    .replace(/([(\[]) /g, "$1")
    .trim();
}

// Split a quote at ellipses into the parts that must each appear on the page.
function quoteSegments(quote) {
  const parts = normalize(quote)
    .split(/\.{3,}|…|\[\s*\.\.\.\s*\]/)
    .map((part) => part.replace(/^[\s"'.,;:]+|[\s"'.,;:]+$/g, ""))
    .filter(Boolean);
  // Never discard a qualifier from a longer quote and verify only the rest.
  return parts.every((part) => part.split(" ").length >= MIN_SEGMENT_WORDS || part.length >= MIN_SEGMENT_CHARS) ? parts : [];
}

function quoteInText(quote, pageText) {
  const segments = quoteSegments(quote);
  if (!segments.length) return { found: false, reason: "quote too short" };
  // Compare without whitespace: inline markup splits text at arbitrary points
  // ("$20<span>/month</span>"), but the characters must still match in order.
  const squash = (text) => text.replace(/\s+/g, "");
  const haystack = squash(normalize(pageText));
  let offset = 0;
  for (const segment of segments) {
    const needle = squash(segment);
    const at = haystack.indexOf(needle, offset);
    if (at < 0) return { found: false, reason: `not found in order: "${segment.slice(0, 80)}"` };
    offset = at + needle.length;
  }
  return { found: true };
}

function sha256(text) {
  return crypto.createHash("sha256").update(text).digest("hex");
}

function chromeBinary() {
  if (process.env.CHROME_BIN) return process.env.CHROME_BIN;
  const base = path.join(os.homedir(), ".cache", "ms-playwright");
  if (!fs.existsSync(base)) return null;
  const dirs = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse();
  for (const dir of dirs) {
    const bin = path.join(base, dir, "chrome-headless-shell-linux64", "chrome-headless-shell");
    if (fs.existsSync(bin)) return bin;
  }
  return null;
}

function renderWithChrome(url, timeoutMs = 45000) {
  const bin = chromeBinary();
  if (!bin) return Promise.resolve(null);
  return new Promise((resolve) => {
    execFile(
      bin,
      ["--no-sandbox", "--headless", "--disable-gpu", `--user-agent=${USER_AGENT}`, "--virtual-time-budget=8000", "--dump-dom", url],
      { timeout: timeoutMs, maxBuffer: 64 * 1024 * 1024 },
      (error, stdout) => resolve(error ? null : stdout)
    );
  });
}

async function pdfToText(buffer) {
  let pdfjs;
  try {
    pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  } catch {
    return null;
  }
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buffer), isEvalSupported: false }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i += 1) {
    const content = await (await doc.getPage(i)).getTextContent();
    pages.push(content.items.map((item) => item.str).join(" "));
  }
  return pages.join("\n");
}

// Fetch a page and return its text. Results are cached per run by the caller.
async function fetchPageText(url) {
  let response;
  try {
    response = await fetch(url, { headers: { "user-agent": USER_AGENT, accept: "text/html,application/pdf;q=0.9,*/*;q=0.8" }, redirect: "follow", signal: AbortSignal.timeout(30000) });
  } catch (error) {
    const rendered = await renderWithChrome(url);
    return rendered ? { ok: true, via: "rendered", text: htmlToText(rendered), finalUrl: url } : { ok: false, error: String(error.message || error) };
  }
  const type = response.headers.get("content-type") || "";
  if (type.includes("pdf") || url.toLowerCase().endsWith(".pdf")) {
    const text = await pdfToText(Buffer.from(await response.arrayBuffer()));
    return text ? { ok: true, via: "pdf", text, finalUrl: response.url } : { ok: false, error: "pdf text extraction unavailable" };
  }
  const html = await response.text();
  return { ok: response.ok, via: "plain", text: htmlToText(html), html, finalUrl: response.url, status: response.status };
}

// Check one quote against one URL, trying a rendered page when the plain fetch misses.
async function checkQuote(url, quote, cache = new Map()) {
  const getPage = async (key, loader) => {
    if (!cache.has(key)) cache.set(key, loader());
    return cache.get(key);
  };
  const plain = await getPage(`plain:${url}`, () => fetchPageText(url));
  if (plain.ok) {
    const match = quoteInText(quote, plain.text);
    if (match.found) return { status: "found", via: plain.via, sha256: sha256(normalize(plain.text)), final_url: plain.finalUrl };
  }
  if (!plain.ok || plain.via === "plain") {
    const rendered = await getPage(`rendered:${url}`, async () => {
      const html = await renderWithChrome(url);
      return html ? { ok: true, text: htmlToText(html) } : { ok: false };
    });
    if (rendered.ok) {
      const match = quoteInText(quote, rendered.text);
      if (match.found) return { status: "found", via: "rendered", sha256: sha256(normalize(rendered.text)), final_url: url };
      return { status: "not_found", reason: match.reason };
    }
  }
  if (!plain.ok) return { status: "fetch_failed", reason: plain.error || `HTTP ${plain.status}` };
  return { status: "not_found", reason: quoteInText(quote, plain.text).reason };
}

module.exports = { normalize, quoteSegments, quoteInText, htmlToText, sha256, checkQuote, fetchPageText, USER_AGENT };
