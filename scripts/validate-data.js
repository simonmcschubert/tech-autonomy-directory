const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const root = path.join(process.cwd(), "src", "_data");

const entityDirs = {
  vendors: ["id", "name", "website_url"],
  tools: ["id", "vendor_id", "name", "slug", "status", "primary_category_id", "homepage_url"],
  categories: ["id", "name", "slug", "buyer_question"],
  capabilities: ["id", "name", "capability_group"],
  "use-cases": ["id", "name", "category_ids", "segment_ids"],
  segments: ["id", "name"],
  scorecards: ["id", "entity_type", "entity_id", "context", "review_id", "scores"],
  sources: ["id", "source_type", "title", "url", "publisher", "accessed_at", "applies_to", "claim_types"],
  reviews: ["id", "entity_type", "entity_id", "reviewed_at", "review_status", "source_ids"],
  stacks: ["id", "name", "segment_id", "use_case_ids", "recommendations"],
  comparisons: ["id", "tool_ids", "category_id", "primary_question", "recommended_for"],
  disclosures: ["id", "entity_type", "entity_id", "disclosure_type", "status"]
};

function readYamlDir(dirName) {
  const dir = path.join(root, dirName);
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir)
    .filter((file) => file.endsWith(".yaml") || file.endsWith(".yml"))
    .map((file) => {
      const fullPath = path.join(dir, file);
      const value = yaml.load(fs.readFileSync(fullPath, "utf8")) || {};
      return { ...value, __file: path.relative(process.cwd(), fullPath) };
    });
}

function fail(message) {
  errors.push(message);
}

const errors = [];
const data = {};

for (const dirName of Object.keys(entityDirs)) {
  data[dirName] = readYamlDir(dirName);
}

for (const [dirName, requiredFields] of Object.entries(entityDirs)) {
  for (const item of data[dirName]) {
    for (const field of requiredFields) {
      if (typeof item[field] === "undefined" || item[field] === null || item[field] === "") {
        fail(`${item.__file}: missing required field "${field}"`);
      }
    }
  }
}

const ids = new Map();
for (const [dirName, items] of Object.entries(data)) {
  for (const item of items) {
    if (!item.id) continue;
    if (ids.has(item.id)) {
      fail(`${item.__file}: duplicate id "${item.id}" also found in ${ids.get(item.id)}`);
    }
    ids.set(item.id, item.__file);
  }
}

function requireId(item, field) {
  const value = item[field];
  if (value && !ids.has(value)) {
    fail(`${item.__file}: "${field}" references missing id "${value}"`);
  }
}

function requireIdList(item, field) {
  const values = item[field] || [];
  if (!Array.isArray(values)) {
    fail(`${item.__file}: "${field}" must be a list`);
    return;
  }
  for (const value of values) {
    if (!ids.has(value)) {
      fail(`${item.__file}: "${field}" references missing id "${value}"`);
    }
  }
}

for (const tool of data.tools) {
  requireId(tool, "vendor_id");
  requireId(tool, "primary_category_id");
  requireIdList(tool, "secondary_category_ids");
}

for (const useCase of data["use-cases"]) {
  requireIdList(useCase, "category_ids");
  requireIdList(useCase, "segment_ids");
}

for (const source of data.sources) {
  requireIdList(source, "applies_to");
}

for (const review of data.reviews) {
  requireId(review, "entity_id");
  requireIdList(review, "source_ids");
}

for (const comparison of data.comparisons) {
  requireIdList(comparison, "tool_ids");
  requireId(comparison, "category_id");
}

for (const disclosure of data.disclosures) {
  requireId(disclosure, "entity_id");
}

const slugs = new Map();
for (const [dirName, items] of Object.entries(data)) {
  for (const item of items) {
    if (!item.slug) continue;
    const key = `${dirName}:${item.slug}`;
    if (slugs.has(key)) {
      fail(`${item.__file}: duplicate slug "${item.slug}" also found in ${slugs.get(key)}`);
    }
    slugs.set(key, item.__file);
  }
}

for (const scorecard of data.scorecards) {
  requireId(scorecard, "entity_id");
  requireId(scorecard, "review_id");

  for (const [dimension, score] of Object.entries(scorecard.scores || {})) {
    if (!Number.isInteger(score.value) || score.value < 1 || score.value > 5) {
      fail(`${scorecard.__file}: score "${dimension}" must be an integer from 1 to 5`);
    }
    if (!score.reason) {
      fail(`${scorecard.__file}: score "${dimension}" is missing a reason`);
    }
  }
}

if (errors.length > 0) {
  console.error("Data validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Data validation passed.");
