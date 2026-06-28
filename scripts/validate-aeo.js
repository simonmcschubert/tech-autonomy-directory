const fs = require("fs");
const path = require("path");

const siteRoot = path.join(process.cwd(), "_site");
const sitemapPath = path.join(siteRoot, "sitemap.xml");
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

function stripTags(html) {
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function countMatches(html, pattern) {
  return (html.match(pattern) || []).length;
}

function pageUrl(filePath) {
  const relative = path.relative(siteRoot, filePath).replace(/\\/g, "/");
  if (relative === "index.html") return "/";
  return `/${relative.replace(/index\.html$/, "")}`;
}

function extractJsonLd(html, url) {
  const scripts = [];
  const pattern = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    try {
      scripts.push(JSON.parse(match[1]));
    } catch (error) {
      fail(`${url}: invalid JSON-LD - ${error.message}`);
    }
  }
  return scripts;
}

function schemaTypes(schemas) {
  return new Set(schemas.flatMap((schema) => {
    const type = schema && schema["@type"];
    return Array.isArray(type) ? type : [type].filter(Boolean);
  }));
}

if (!fs.existsSync(siteRoot)) {
  fail("_site does not exist. Run the Eleventy build before validate-aeo.js.");
}

const sitemapUrls = new Set();
if (fs.existsSync(sitemapPath)) {
  const sitemap = fs.readFileSync(sitemapPath, "utf8");
  for (const match of sitemap.matchAll(/<loc>https?:\/\/[^/]+([^<]+)<\/loc>/g)) {
    sitemapUrls.add(match[1]);
  }
}

for (const filePath of walk(siteRoot)) {
  const url = pageUrl(filePath);
  if (url === "/404.html") continue;
  if (sitemapUrls.size && !sitemapUrls.has(url)) continue;

  const html = fs.readFileSync(filePath, "utf8");
  const h1Count = countMatches(html, /<h1\b/gi);
  if (h1Count !== 1) {
    fail(`${url}: expected exactly one H1, found ${h1Count}`);
  }

  const canonicalMatch = html.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["'][^>]*>/i);
  if (!canonicalMatch) {
    fail(`${url}: missing canonical link`);
  } else if (!canonicalMatch[1].endsWith(url)) {
    fail(`${url}: canonical href "${canonicalMatch[1]}" does not end with page URL`);
  }

  const schemas = extractJsonLd(html, url);
  const types = schemaTypes(schemas);
  const isMajorEditorialPage = /^\/(guides|comparisons|alternatives|stacks|agent-workflows)\/[^/]+\/$/.test(url);
  const isToolPage = /^\/tools\/[^/]+\/$/.test(url);
  const isCategoryPage = /^\/categories\/[^/]+\/$/.test(url);
  const hasDirectAnswer = /class=["'][^"']*\bdirect-answer\b/.test(html);
  const hasRelatedQuestions = /class=["'][^"']*\brelated-questions\b/.test(html);
  const hasSources = /class=["'][^"']*\bsource-list\b/.test(html);

  if (isMajorEditorialPage && !hasDirectAnswer) {
    fail(`${url}: major editorial pages must render a direct-answer block`);
  }
  if (isMajorEditorialPage && !types.has("Article") && !types.has("HowTo")) {
    fail(`${url}: major editorial pages must render Article or HowTo JSON-LD`);
  }
  if (isToolPage && !types.has("SoftwareApplication")) {
    fail(`${url}: tool pages must render SoftwareApplication JSON-LD`);
  }
  if (isCategoryPage && /class=["'][^"']*\bgrid\b/.test(html) && !types.has("ItemList")) {
    fail(`${url}: category pages must render ItemList JSON-LD for the visible tool list`);
  }
  if (hasRelatedQuestions && !types.has("FAQPage")) {
    fail(`${url}: related questions are visible but FAQPage JSON-LD is missing`);
  }
  if (types.has("FAQPage") && !hasRelatedQuestions) {
    fail(`${url}: FAQPage JSON-LD is present without visible related questions`);
  }
  if (types.has("ItemList") && !isCategoryPage) {
    fail(`${url}: ItemList JSON-LD should only be emitted for visible category lists`);
  }
  if (hasSources && !/<section\b[^>]*class=["'][^"']*\bsource-list\b[\s\S]*?<a\b/i.test(html)) {
    fail(`${url}: source list section is present without source links`);
  }

  const directAnswerMatch = html.match(/<section\b[^>]*class=["'][^"']*\bdirect-answer\b[\s\S]*?<\/section>/i);
  if (directAnswerMatch) {
    const words = stripTags(directAnswerMatch[0]).split(/\s+/).filter(Boolean).length;
    if (words < 42 || words > 90) {
      fail(`${url}: rendered direct answer should be roughly 40-80 words plus heading, found ${words}`);
    }
  }
}

if (errors.length > 0) {
  console.error("AEO validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("AEO validation passed.");
