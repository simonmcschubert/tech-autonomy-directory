const fs = require("fs");
const path = require("path");

// Scans the built site for internal links that do not resolve to a generated
// file. Runs after the build (it reads _site), so `pnpm check` catches broken
// /tools/, /categories/, /guides/, /comparisons/ links before deploy or merge.
const siteRoot = path.join(process.cwd(), "_site");
const errors = [];

function fail(message) {
  errors.push(message);
}

function walk(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    if (entry.isFile() && entry.name.endsWith(".html")) return [fullPath];
    return [];
  });
}

function pageUrl(filePath) {
  const relative = path.relative(siteRoot, filePath).replace(/\\/g, "/");
  if (relative === "index.html") return "/";
  return `/${relative.replace(/index\.html$/, "")}`;
}

// An internal link resolves if any of the candidate targets exists on disk:
// a directory index (/p/ -> /p/index.html), an exact file (/p.xml), or /p.html.
function resolves(href) {
  const clean = href.split("#")[0].split("?")[0];
  if (clean === "" || clean === "/") {
    return fs.existsSync(path.join(siteRoot, "index.html"));
  }
  const rel = clean.replace(/^\/+/, "");
  const candidates = [
    path.join(siteRoot, rel, "index.html"),
    path.join(siteRoot, rel),
    path.join(siteRoot, `${rel}.html`),
  ];
  return candidates.some((candidate) => fs.existsSync(candidate));
}

if (!fs.existsSync(siteRoot)) {
  console.error("Link validation failed: _site not found. Run the build first.");
  process.exit(1);
}

const pages = walk(siteRoot);
// target href -> set of source page URLs that link to it
const broken = new Map();

for (const file of pages) {
  const html = fs.readFileSync(file, "utf8");
  const hrefs = new Set();
  const pattern = /href=["'](\/[^"']*)["']/g;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const href = match[1];
    if (href.startsWith("//")) continue; // protocol-relative external link
    hrefs.add(href);
  }
  for (const href of hrefs) {
    if (!resolves(href)) {
      if (!broken.has(href)) broken.set(href, new Set());
      broken.get(href).add(pageUrl(file));
    }
  }
}

for (const [href, sources] of broken) {
  const sample = Array.from(sources).sort();
  const shown = sample.slice(0, 3).join(", ");
  const more = sample.length > 3 ? ` (+${sample.length - 3} more)` : "";
  fail(`broken internal link ${href} <- ${shown}${more}`);
}

if (errors.length > 0) {
  console.error("Link validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Link validation passed. Checked ${pages.length} pages.`);
