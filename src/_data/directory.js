const path = require("path");
const { entityFolders, readYamlDir } = require("../../lib/entities");

const dataRoot = __dirname;
const directory = {};

for (const folder of entityFolders) {
  const key = folder.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  directory[key] = readYamlDir(path.join(dataRoot, folder));
}

// Agent-workflow pages render directly from these data records via
// src/agent-workflows/workflow.njk, so unlike markdown content they do not pass
// through Eleventy's markdown status preprocessor. Keep the same publication
// rule here: only explicitly online workflow records are routed or listed.
if (Array.isArray(directory.agentWorkflows)) {
  directory.agentWorkflows = directory.agentWorkflows.filter((workflow) => workflow.status === "online");
}

module.exports = directory;
