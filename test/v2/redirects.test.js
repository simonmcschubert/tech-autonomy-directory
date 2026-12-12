const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { ROOT, readYamlDir, loadDataset } = require("../../lib/v2/method");
const redirects = require("../../src/_data/redirects");

test("every published v1 category still opens or redirects to a live category", () => {
  const previous = readYamlDir(path.join(ROOT, "archive/v1/src/_data/categories"));
  const current = new Set(loadDataset().categories.map(({ id }) => `/categories/${id}/`));
  const rules = new Map(redirects().trim().split("\n").map((line) => {
    const [from, to, status] = line.split(" ");
    return [from, { to, status }];
  }));
  for (const { slug, published } of previous) {
    if (published === false) continue;
    const url = `/categories/${slug}/`;
    const bare = url.slice(0, -1);
    if (current.has(url)) {
      assert.ok(!rules.has(url) && !rules.has(bare), url);
      continue;
    }
    const rule = rules.get(url);
    assert.equal(rule?.status, "301", url);
    assert.deepEqual(rules.get(bare), rule, bare);
    assert.ok(rule.to === "/categories/" || current.has(rule.to), url);
  }
  assert.equal(rules.get("/categories/customer-support/").to, "/categories/");
  assert.equal(rules.get("/categories/forms/").to, "/categories/forms-surveys/");
});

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
