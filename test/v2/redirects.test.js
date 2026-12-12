const test = require("node:test");
const assert = require("node:assert/strict");
const redirects = require("../../src/_data/redirects");

test("exact v1 links precede all wildcard redirects in the Worker", () => {
  const sources = new Set();
  let dynamic = false;
  for (const line of redirects().trim().split("\n")) {
    const [from] = line.split(" ");
    assert.ok(!sources.has(from), `Duplicate redirect for ${from}`);
    sources.add(from);
    if (from.includes("*")) dynamic = true;
    else assert.equal(dynamic, false, `Late static rule for ${from}`);
  }
  assert.ok(sources.has("/tools/odoo-community/"));
});
