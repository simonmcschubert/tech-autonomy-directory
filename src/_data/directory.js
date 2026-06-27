const path = require("path");
const { entityFolders, readYamlDir } = require("../../lib/entities");

const dataRoot = __dirname;
const directory = {};

for (const folder of entityFolders) {
  const key = folder.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  directory[key] = readYamlDir(path.join(dataRoot, folder));
}

module.exports = directory;
