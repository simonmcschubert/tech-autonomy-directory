const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const yaml = require("js-yaml");
const { DATA, loadMethod } = require("../../lib/v2/method");
const { finalize } = require("../../scripts/v2/finalize-run");

test("finalization needs independent answers for every offering and checks evidence itself", async (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ta-run-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const write = (file, doc) => {
    const full = path.join(dir, file);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, JSON.stringify(doc));
  };
  fs.cpSync(path.join(DATA, "method"), path.join(dir, "method"), { recursive: true });
  write("categories.yaml", { categories: [{ id: "crm" }] });
  const offerings = ["a--cloud", "b--cloud"];
  write("tools/sample.yaml", { id: "sample", category: "crm",
    offerings: offerings.map((id) => ({ id, label: id, deployment: "vendor_cloud" })) });
  const vendors = ["claude", "openai"];
  const run = { method_version: loadMethod().method.version, prompt_version: "test", offerings, vendors };
  write("runs/test/run.yaml", run);
  const answer = (offering, vendor) => ({
    offering, vendor, prompt_version: "test",
    answers: { "ai.public_api": { value: "yes", evidence: [
      { url: "invalid", quote: "any test quote", check: { status: "found" } }
    ] } }
  });
  for (const id of offerings) {
    for (const vendor of vendors) write(`runs/test/answers/${id}/${vendor}.json`, answer(id, vendor));
  }
  const file = "runs/test/answers/b--cloud/openai.json";
  const valid = answer("b--cloud", "openai");
  for (const change of [{ vendor: "claude" }, { offering: "a--cloud" }, { prompt_version: "earlier" }]) {
    write(file, { ...valid, ...change });
    await assert.rejects(finalize("test", null, dir), /b--cloud: fewer than two independent answers/);
    assert.ok(!fs.existsSync(path.join(dir, "facts/a--cloud.yaml")));
  }
  write(file, valid);
  await finalize("test", { openai: "test-model" }, dir);
  const record = yaml.load(fs.readFileSync(path.join(dir, "facts/b--cloud.yaml"), "utf8"));
  assert.equal(record.models.openai, "test-model");
  assert.equal(record.facts["ai.public_api"].status, "no_evidence");
  assert.equal(record.facts["ai.public_api"].value, "unknown");
});
