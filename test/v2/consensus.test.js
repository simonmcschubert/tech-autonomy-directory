const test = require("node:test");
const assert = require("node:assert/strict");
const { decideField, valueKey } = require("../../lib/v2/consensus");
const { loadMethod } = require("../../lib/v2/method");

const criterion = { id: "x.c", applies_to: ["vendor_cloud"] };
const found = (quote = "a quote from the page") => [{ url: "https://example.com/a", quote, check: { status: "found", via: "plain", sha256: "h" } }];
const missing = [{ url: "https://example.com/a", quote: "made up", check: { status: "not_found" } }];

test("choice filters only accept their defined answers, even with matching evidence", () => {
  const field = loadMethod().byId.get("cost.nonprofit_discount");
  function decide(value) {
    const answers = { [field.id]: { value, evidence: found() } };
    return decideField(field, "vendor_cloud", { claude: answers, openai: answers });
  }
  assert.equal(decide("yes").status, "agreed");
  assert.equal(decide("partial").value, "unknown");
  assert.equal(decide("available").value, "unknown");
});

test("two vendors that agree with found quotes publish the fact", () => {
  const fact = decideField(criterion, "vendor_cloud", { claude: { "x.c": { value: "yes", evidence: found() } }, openai: { "x.c": { value: "yes", evidence: found("other quote here") } } });
  assert.equal(fact.status, "agreed");
  assert.equal(fact.value, "yes");
  assert.equal(fact.confidence, "high");
  assert.equal(fact.evidence.length, 2);
});

test("a later researcher's price quote survives earlier citations and duplicate text", () => {
  const field = loadMethod().byId.get("info.cheapest_paid_price");
  const answer = (...quotes) => ({
    [field.id]: { value: { amount: 7, currency: "EUR", plan: "Starter" }, evidence: quotes.flatMap(found) }
  });
  const fact = decideField(field, "vendor_cloud", {
    claude: answer("Starter for small teams", "Billed once a year", "A limited time discount"),
    openai: answer("Starter for small teams", "Starter costs €7 per month")
  });
  assert.equal(fact.evidence.length, 4);
  assert.equal(fact.evidence.at(-1).quote, "Starter costs €7 per month");
});

test("a list or price written as JSON text counts as the value it spells out", () => {
  const { byId } = loadMethod();
  const decide = (id, a, b) => decideField(byId.get(id), "vendor_cloud", {
    claude: { [id]: { value: a, evidence: found() } }, mistral: { [id]: { value: b, evidence: found() } }
  });
  const price = { amount: 9.9, currency: "EUR", plan: "Comfort" };
  assert.deepEqual(decide("info.cheapest_paid_price", JSON.stringify(price), price).value, price);
  assert.deepEqual(decide("info.data_regions", '["EU"]', ["EU"]).value, ["EU"]);
  assert.equal(decide("info.cheapest_paid_price", "{broken", price).status, "unresolved");
});

test("two vendors that disagree stay unresolved", () => {
  const fact = decideField(criterion, "vendor_cloud", { claude: { "x.c": { value: "yes", evidence: found() } }, openai: { "x.c": { value: "partial", evidence: found() } } });
  assert.equal(fact.status, "unresolved");
  assert.equal(fact.value, "unknown");
});

test("an answer whose quote was not found does not count", () => {
  const fact = decideField(criterion, "vendor_cloud", { claude: { "x.c": { value: "yes", evidence: found() } }, openai: { "x.c": { value: "yes", evidence: missing } } });
  assert.equal(fact.status, "unresolved");
});

test("the 300-character brief limit applies to each supporting quote", () => {
  const answer = (n) => ({ "x.c": { value: "yes", evidence: found("a".repeat(n)) } });
  const decide = (n) => decideField(criterion, "vendor_cloud", { claude: answer(300), openai: answer(n) });
  assert.equal(decide(300).status, "agreed");
  assert.equal(decide(301).status, "unresolved");
});

test("three vendors: two of three decide with medium confidence", () => {
  const fact = decideField(criterion, "vendor_cloud", {
    claude: { "x.c": { value: "no", evidence: found() } },
    openai: { "x.c": { value: "no", evidence: found() } },
    mistral: { "x.c": { value: "yes", evidence: found() } }
  });
  assert.equal(fact.status, "agreed");
  assert.equal(fact.value, "no");
  assert.equal(fact.confidence, "medium");
  assert.deepEqual(fact.agreed_by, ["claude", "openai"]);
});

test("three vendors all unknown gives no_evidence", () => {
  const unknown = { "x.c": { value: "unknown", evidence: [] } };
  const fact = decideField(criterion, "vendor_cloud", { claude: unknown, openai: unknown, mistral: unknown });
  assert.equal(fact.status, "no_evidence");
});

test("a single vendor can never publish", () => {
  const fact = decideField(criterion, "vendor_cloud", { claude: { "x.c": { value: "yes", evidence: found() } } });
  assert.equal(fact.status, "insufficient_vendors");
});

test("criteria that do not apply are not_applicable regardless of answers", () => {
  const fact = decideField(criterion, "self_hosted", { claude: { "x.c": { value: "yes", evidence: found() } }, openai: { "x.c": { value: "yes", evidence: found() } } });
  assert.equal(fact.status, "not_applicable");
});

test("info values compare by type", () => {
  const price = (amount) => valueKey({ type: "price" }, { amount, currency: "EUR" });
  assert.notEqual(price(0), price(1));
  assert.equal(price(-1), null);
  assert.equal(valueKey({ type: "price" }, { amount: 10 }), null);
  assert.equal(valueKey({ type: "country" }, "de"), valueKey({ type: "country" }, "DE "));
  assert.equal(valueKey({ type: "text" }, "HubSpot, Inc."), valueKey({ type: "text" }, "hubspot inc"));
  assert.equal(valueKey({ type: "list" }, ["US", "EU"]), valueKey({ type: "list" }, ["eu", "us"]));
  assert.equal(valueKey({ type: "price" }, { amount: 15, currency: "EUR" }), valueKey({ type: "price" }, { amount: 15.2, currency: "eur" }));
  assert.notEqual(valueKey({ type: "price" }, { amount: 15, currency: "EUR" }), valueKey({ type: "price" }, { amount: 20, currency: "EUR" }));
});

test("region lists and none answers normalise before comparison", () => {
  const { valueKey } = require("../../lib/v2/consensus");
  const list = { type: "list" };
  const text = { type: "text" };
  assert.equal(valueKey(list, ["EU (Germany)", "US", "Canada", "Australia"]), valueKey(list, ["US", "CA", "AU", "EU"]));
  assert.equal(valueKey(list, ["Germany", "Czech Republic"]), "EU");
  assert.equal(valueKey(list, ["SE", "CA"]), "CA|EU");
  assert.notEqual(valueKey(list, ["AG"]), valueKey(list, ["AS"]));
  assert.equal(valueKey(text, "None (independent, publicly listed)"), "none");
  assert.equal(valueKey(text, "Alphabet Inc. (US)"), valueKey(text, "Alphabet (US)"));
});
