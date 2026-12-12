const test = require("node:test");
const assert = require("node:assert/strict");
const { quoteInText, htmlToText, quoteSegments } = require("../../lib/v2/quotes");

const page = htmlToText(`<html><head><script>var x = "hidden";</script></head><body>
  <h1>Data&nbsp;Processing Agreement</h1>
  <p>We offer a GDPR-compliant DPA that customers can accept in the account settings.</p>
  <p>Customer data is stored in Frankfurt, Germany.</p></body></html>`);

test("finds a verbatim quote across tags, entities and case", () => {
  assert.equal(quoteInText("We offer a GDPR-compliant DPA", page).found, true);
  assert.equal(quoteInText("data processing agreement", page).found, true);
});

test("accepts ellipses when every part matches", () => {
  assert.equal(quoteInText("We offer a GDPR-compliant DPA ... stored in Frankfurt, Germany", page).found, true);
});

test("ellipsis matching cannot omit a short claim or reorder passages", () => {
  assert.equal(quoteInText("No API ... access to the full database", "We offer access to the full database").found, false);
  assert.equal(quoteInText("All paid plans ... no data export", "no data export on free tier. All paid plans include export").found, false);
  assert.equal(quoteInText("All paid plans ... All paid plans", "All paid plans").found, false);
  assert.equal(quoteInText("… We offer a GDPR-compliant DPA …", page).found, true);
});

test("rejects paraphrases and invented text", () => {
  assert.equal(quoteInText("We provide a DPA for all customers", page).found, false);
  assert.equal(quoteInText("We offer a GDPR-compliant DPA ... stored in Dublin, Ireland", page).found, false);
});

test("ignores script content and rejects too-short quotes", () => {
  assert.equal(quoteInText("var x = hidden", page).found, false);
  assert.deepEqual(quoteSegments("DPA"), []);
});

test("normalises typographic quotes and dashes", () => {
  const text = htmlToText("<p>It’s stored – in the EU “region”</p>");
  assert.equal(quoteInText(`It's stored - in the EU "region"`, text).found, true);
});

test("spaces left by inline markup before punctuation are ignored", () => {
  const { quoteInText, htmlToText } = require("../../lib/v2/quotes");
  const page = htmlToText("<p>For <b>Starter</b>, <b>Professional</b>, and <b>Enterprise</b> accounts, 2FA is required.</p>");
  assert.equal(quoteInText("For Starter, Professional, and Enterprise accounts, 2FA is required.", page).found, true);
});

test("whitespace from inline markup inside a quote is ignored", () => {
  const { quoteInText, htmlToText } = require("../../lib/v2/quotes");
  const page = htmlToText("<p>Smart CRM Starter starts at $20<span>/month</span> per core seat</p>");
  assert.equal(quoteInText("Starter starts at $20/month per core seat", page).found, true);
  assert.equal(quoteInText("Starter starts at $25/month per core seat", page).found, false);
});

test("a long single token such as a URL counts as a quote, a short one does not", () => {
  const { quoteInText } = require("../../lib/v2/quotes");
  const page = "Contact: mailto:security@example.com Policy: https://hackerone.com/example Past incidents";
  assert.equal(quoteInText("Policy: https://hackerone.com/example", page).found, true);
  assert.equal(quoteInText("Past incidents", page).reason, "quote too short");
});
