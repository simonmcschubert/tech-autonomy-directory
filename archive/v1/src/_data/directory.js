const path = require("path");
const { entityFolders, readYamlDir } = require("../../lib/entities");

const dataRoot = __dirname;
const directory = {};
const includeDraftContent = process.env.CONTENT_PREVIEW === "true";

for (const folder of entityFolders) {
  const key = folder.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  directory[key] = readYamlDir(path.join(dataRoot, folder));
}

// Agent-workflow pages render directly from these data records via
// src/agent-workflows/workflow.njk, so unlike markdown content they do not pass
// through Eleventy's markdown status preprocessor. Keep the same publication
// rule here: only explicitly online workflow records are routed or listed.
if (Array.isArray(directory.agentWorkflows)) {
  directory.agentWorkflows = directory.agentWorkflows.filter((workflow) => (
    workflow.status === "online" || (includeDraftContent && workflow.status === "draft")
  ));
}

// Tools and categories render from data via tool.njk and category.njk with no
// markdown status gate of their own. Their `status` field is a lifecycle value
// (active/beta/...), not a publish flag, so use an explicit `published: false`
// to withhold a record from the rendered site and listings. This keeps
// incomplete directory entries (e.g. tools without a scorecard yet) out of the
// live site until reviewed. Records without the field stay published, and the
// validator reads each folder directly, so drafts are still validated.
for (const key of ["tools", "categories"]) {
  if (Array.isArray(directory[key])) {
    directory[key] = includeDraftContent
      ? directory[key]
      : directory[key].filter((record) => record.published !== false);
  }
}

module.exports = directory;
