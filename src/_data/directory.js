const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const dataRoot = __dirname;
const folders = [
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

function readFolder(folder) {
  const dir = path.join(dataRoot, folder);
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir)
    .filter((file) => file.endsWith(".yaml") || file.endsWith(".yml"))
    .sort()
    .map((file) => {
      const fullPath = path.join(dir, file);
      return yaml.load(fs.readFileSync(fullPath, "utf8")) || {};
    });
}

const directory = {};

for (const folder of folders) {
  const key = folder.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  directory[key] = readFolder(folder);
}

module.exports = directory;
