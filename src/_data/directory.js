const path = require("path");
const { entityFolders, readYamlDir } = require("../../lib/entities");

const dataRoot = __dirname;
const directory = {};

for (const folder of entityFolders) {
  const key = folder.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  directory[key] = readYamlDir(path.join(dataRoot, folder));
}

// Agent-workflow pages render directly from these data records via
// src/agent-workflows/workflow.njk, so unlike markdown content they have no
// build-time draft gate. Honour an optional `status: draft` by withholding
// those records from the rendered site (and the workflow index). Records with
// no status stay published. The validator still reads the folder directly, so
// draft records are validated even while hidden.
if (Array.isArray(directory.agentWorkflows)) {
  directory.agentWorkflows = directory.agentWorkflows.filter((workflow) => workflow.status !== "draft");
}

module.exports = directory;
