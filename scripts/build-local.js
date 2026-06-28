// Run with: node scripts/build-local.js

const { spawnSync } = require("child_process");
const fs = require("fs");
const http = require("http");
const path = require("path");

const root = path.resolve(__dirname, "..");
const outputDir = path.join(root, "_site");
const eleventyCli = path.join(root, "node_modules", "@11ty", "eleventy", "cmd.cjs");
const host = "127.0.0.1";
const defaultPort = Number.parseInt(process.env.PORT || "8080", 10);
const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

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

function sendFile(res, filePath, statusCode = 200) {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Local server error.");
      return;
    }

    res.writeHead(statusCode, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream"
    });
    res.end(content);
  });
}

function resolveRequestPath(urlPath) {
  const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
  const normalizedPath = path.normalize(decodedPath).replace(/^(\.\.[/\\])+/, "");
  const requestedPath = path.join(outputDir, normalizedPath);

  if (!requestedPath.startsWith(outputDir)) {
    return null;
  }

  if (fs.existsSync(requestedPath) && fs.statSync(requestedPath).isDirectory()) {
    return path.join(requestedPath, "index.html");
  }

  return requestedPath;
}

function createServer() {
  return http.createServer((req, res) => {
    const filePath = resolveRequestPath(req.url || "/");
    const notFoundPath = path.join(outputDir, "404.html");

    if (!filePath) {
      sendFile(res, notFoundPath, 404);
      return;
    }

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      sendFile(res, filePath);
      return;
    }

    sendFile(res, notFoundPath, 404);
  });
}

function listen(port, attemptsRemaining) {
  const server = createServer();

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE" && attemptsRemaining > 0) {
      listen(port + 1, attemptsRemaining - 1);
      return;
    }

    console.error(`\nCould not start local server on port ${port}: ${error.message}`);
    process.exit(1);
  });

  server.listen(port, host, () => {
    console.log("\nLocal server running.");
    console.log(`URL: http://${host}:${port}/`);
    console.log("Press Ctrl+C to stop.");
  });
}

console.log("Starting local build for testing...");
process.env.CONTENT_PREVIEW = "true";

run("Validate directory data", process.execPath, [path.join("scripts", "validate-data.js")]);
fs.rmSync(outputDir, { recursive: true, force: true });
run("Build Eleventy site", process.execPath, [eleventyCli]);

if (!fs.existsSync(path.join(outputDir, "index.html"))) {
  console.error("\nLocal build finished, but _site/index.html was not created.");
  process.exit(1);
}

console.log("\nLocal build completed.");
console.log(`Output: ${path.relative(root, outputDir)}`);
listen(Number.isNaN(defaultPort) ? 8080 : defaultPort, 10);
