const test = require("node:test");
const assert = require("node:assert/strict");
const { loadDataset, loadMethod } = require("../../lib/v2/method");
const { infoFields } = loadMethod();

test("filter-only facts support exact choices, regions, companies and EUR price caps", async () => {
  const { matchesFilters, optionsFor } = await import("../../src/assets/js/filters.mjs");
  const facts = {
    "info.data_regions": ["EU (Germany)", "US"],
    "info.hq_country": "DE",
    "info.ultimate_parent": "none",
    "info.licence": "AGPL-3.0-only",
    "info.cheapest_paid_price": { currency: "EUR", amount: 0 },
    "info.sso_plan_price": { currency: "USD", amount: 10 },
    "ai.webhooks": "partial",
    "ai.scoped_access": "unknown",
    "cost.monthly_billing": "not_applicable"
  };
  const match = (filters) => matchesFilters(infoFields, facts, filters);
  assert.ok(match({
    "info.hq_country": "de", "info.data_regions": "EU", "info.licence": "AGPL-3.0-only",
    "info.ultimate_parent": "none", "info.cheapest_paid_price": 0, "ai.webhooks": "partial"
  }));
  assert.ok(!match({ "ai.webhooks": "yes" }));
  assert.ok(!match({ "info.sso_plan_price": 11 }));
  assert.ok(!match({ "ai.scoped_access": "no" }));
  assert.ok(!match({ "cost.monthly_billing": "no" }));
  assert.ok(!match({ "ai.sandbox": "yes" }));
  assert.deepEqual(optionsFor({ id: "info.data_regions", type: "list" }, [{ facts }, { facts: {} }]), ["EU", "US"]);
});

test("a tool listed in two categories is found in both, once each", async () => {
  const { findOfferings } = await import("../../src/assets/js/filters.mjs");
  const { offerings } = loadDataset();
  const records = offerings.map((o) => ({ ...o, areas: {}, facts: {} }));
  const shared = offerings.find((o) => o.categories.length > 1);
  assert.ok(shared);
  for (const category of shared.categories) {
    const ids = findOfferings(records, infoFields, { category }, {}).map(({ o }) => o.id);
    assert.equal(ids.filter((id) => id === shared.id).length, 1, category);
  }
});
