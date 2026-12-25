// Loads the v2 evaluation method (data/method/) and the v2 dataset (data/).
// Single entry point for the site, the validator, the pipeline scripts and the
// MCP server, so they all read the same method version.
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const ROOT = path.join(__dirname, "..", "..");
const DATA = path.join(ROOT, "data");

function readYaml(file) {
  return yaml.load(fs.readFileSync(file, "utf8"));
}

function readYamlDir(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".yaml"))
    .sort()
    .map((name) => ({ ...readYaml(path.join(dir, name)), __file: path.join(dir, name) }));
}

function loadMethod(dataDir = DATA) {
  const method = readYaml(path.join(dataDir, "method", "method.yaml"));
  const { criteria, info_fields: infoFields } = readYaml(path.join(dataDir, "method", "criteria.yaml"));
  const byId = new Map([...criteria, ...infoFields].map((item) => [item.id, item]));
  return { method, criteria, infoFields, byId };
}

// A tool is researched once but can be listed in more categories (`also_in`).
function toolCategories(tool) {
  return [tool.category, ...(tool.also_in || [])];
}

function loadDataset(dataDir = DATA) {
  const { method, criteria, infoFields, byId } = loadMethod(dataDir);
  const categories = readYaml(path.join(dataDir, "categories.yaml")).categories;
  const tools = readYamlDir(path.join(dataDir, "tools"));
  const facts = new Map(readYamlDir(path.join(dataDir, "facts")).map((record) => [record.offering, record]));
  const offerings = tools.flatMap((tool) =>
    (tool.offerings || []).map((offering) => ({ ...offering, tool_id: tool.id, tool_name: tool.name, category: tool.category, categories: toolCategories(tool) }))
  );
  return { method, criteria, infoFields, byId, categories, tools, offerings, facts };
}

// The criteria and info fields that apply to a deployment type.
function applicableFields(methodData, deployment) {
  const applies = (item) => (item.applies_to || []).includes(deployment);
  return {
    criteria: methodData.criteria.filter(applies),
    infoFields: methodData.infoFields.filter(applies)
  };
}

module.exports = { ROOT, DATA, readYaml, readYamlDir, toolCategories, loadMethod, loadDataset, applicableFields };
