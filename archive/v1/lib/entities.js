// Single source of truth for the directory's entity folders and YAML loading.
// Imported by both the Eleventy data layer (src/_data/directory.js) and the
// build-time validator (scripts/validate-data.js) so the two cannot drift.
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const entityFolders = [
  "vendors",
  "tools",
  "categories",
  "capabilities",
  "use-cases",
  "segments",
  "scorecards",
  "sources",
  "reviews",
  "stacks",
  "agent-workflows",
  "comparisons",
  "disclosures"
];

// Read every .yaml/.yml file in a directory tree into parsed objects.
// Pass { attachFile: true } to record the source path on each item as __file
// (used by the validator for human-readable error messages).
function readYamlDir(dir, { attachFile = false } = {}) {
  if (!fs.existsSync(dir)) return [];

  function yamlFiles(currentDir) {
    return fs.readdirSync(currentDir, { withFileTypes: true }).flatMap((entry) => {
      const fullPath = path.join(currentDir, entry.name);
      if (entry.isDirectory()) return yamlFiles(fullPath);
      if (!entry.isFile() || (!entry.name.endsWith(".yaml") && !entry.name.endsWith(".yml"))) return [];
      return [fullPath];
    });
  }

  return yamlFiles(dir)
    .sort()
    .map((fullPath) => {
      const value = yaml.load(fs.readFileSync(fullPath, "utf8")) || {};
      return attachFile ? { ...value, __file: path.relative(process.cwd(), fullPath) } : value;
    });
}

module.exports = { entityFolders, readYamlDir };
