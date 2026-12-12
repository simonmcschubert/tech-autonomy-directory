const test = require("node:test");
const assert = require("node:assert/strict");
const { loadMethod, applicableFields } = require("../../lib/v2/method");
const { areaScores, fit } = require("../../lib/v2/scoring");

const catalogue = loadMethod();
const { method, criteria, infoFields, byId } = catalogue;

test("the approved method separates scoring from research-only filters", () => {
  assert.equal(criteria.length, 20);
  assert.equal(infoFields.length, 19);
  assert.equal(byId.has("ai.sandbox"), false);
  assert.equal(byId.get("res.status_page").weight, 1);
  assert.equal(byId.get("res.active_maintenance").weight, 3);
  for (const deployment of Object.keys(method.deployments)) {
    const active = applicableFields(catalogue, deployment);
    const score = (facts) => areaScores(method, criteria, deployment, facts);
    const filters = Object.fromEntries(active.infoFields.map((f) => [f.id, { value: "yes" }]));
    assert.deepEqual(score(filters), score({}));
    const prices = score({ "cost.public_pricing": { value: "yes" }, "cost.free_option": { value: "no" } });
    const cost = prices.find((a) => a.area === "cost");
    assert.deepEqual(cost.items.map((item) => item.id), ["cost.public_pricing"]);
    assert.equal(cost.score, 1);
    assert.equal(cost.coverage, 1);
    assert.equal(cost.shown, true);
    const api = prices.find((a) => a.area === "ai_access");
    assert.deepEqual(api.items.map((item) => item.id), ["ai.public_api"]);
    assert.equal(api.shown, false);
    assert.ok(active.infoFields.some((f) => f.id === "ai.official_mcp_server"));
  }
});

test("unknown never counts as yes and lowers coverage", () => {
  const dpCloud = criteria.filter((c) => c.area === "data_protection" && c.applies_to.includes("vendor_cloud"));
  const facts = { [dpCloud[0].id]: { value: "yes" } };
  const dp = areaScores(method, criteria, "vendor_cloud", facts).find((a) => a.area === "data_protection");
  assert.equal(dp.score, 1);
  assert.equal(dp.known, 1);
  assert.equal(dp.shown, false); // coverage below the threshold
});

test("weighted score uses yes=1, partial=0.5, no=0", () => {
  const facts = {
    "res.status_page": { value: "yes" },
    "res.restore": { value: "partial" },
    "res.breach_notification": { value: "no" },
    "res.active_maintenance": { value: "yes" },
    "res.uptime_sla": { value: "no" }
  };
  const resilience = (deployment) => areaScores(method, criteria, deployment, facts).find((a) => a.area === "resilience");
  const result = resilience("vendor_cloud");
  assert.equal(result.score, (1 + 2 * 0.5 + 0) / 4);
  assert.equal(resilience("self_hosted").score, (3 + 2 * 0.5) / 5);
  assert.equal(result.coverage, 1);
  assert.equal(result.shown, true);
});

test("fit ignores hidden areas and zero weights", () => {
  const results = [
    { area: "a", shown: true, score: 1 },
    { area: "b", shown: true, score: 0 },
    { area: "c", shown: false, score: null }
  ];
  assert.equal(fit(results, { a: 1, b: 1, c: 5 }), 0.5);
  assert.equal(fit(results, { a: 3, b: 1 }), 0.75);
  assert.equal(fit(results, { a: 0, b: 0 }), null);
});
