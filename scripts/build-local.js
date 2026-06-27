const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "_site");

function run(label, command, args) {
  console.log(`\n> ${label}`);
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32"
  });

  if (result.error) {
    console.error(`\nLocal build failed while running ${command}: ${result.error.message}`);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(`\nLocal build failed during: ${label}`);
    process.exit(result.status || 1);
  }
}

console.log("Starting local build for testing...");

run("Validate directory data", "npm", ["run", "validate:data"]);
run("Build Eleventy site", "npm", ["run", "build"]);

if (!fs.existsSync(path.join(outputDir, "index.html"))) {
  console.error("\nLocal build finished, but _site/index.html was not created.");
  process.exit(1);
}

console.log("\nLocal build completed.");
console.log(`Output: ${path.relative(root, outputDir)}`);
console.log("Preview with: npm run dev");
