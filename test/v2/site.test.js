const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { loadDataset } = require("../../lib/v2/method");

const root = path.join(__dirname, "../../_site");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const built = { skip: !fs.existsSync(path.join(root, "sitemap.xml")) && "build the site first" };

test("the finder exposes the criterion counts behind each area's coverage", built, () => {
  const { offerings } = JSON.parse(read("api/v2/offerings.json"));
  for (const offering of offerings) {
    const full = JSON.parse(read(`api/v2/offerings/${offering.id}.json`));
    for (const area of full.areas) {
      const compact = offering.areas[area.area];
      assert.equal(compact.known, area.known);
      assert.equal(compact.applicable, area.applicable);
      assert.equal(compact.coverage, area.known / area.applicable);
    }
  }
});

test("planned categories show the selection without advertising verified ratings", built, () => {
  const { categories, tools } = loadDataset();
  const sitemap = read("sitemap.xml");
  for (const category of categories) {
    const url = `/categories/${category.id}/`;
    const html = read(url + "index.html");
    const published = tools.filter((t) => t.category === category.id || t.also_in?.includes(category.id));
    assert.equal(sitemap.includes(url), published.length > 0, url);
    assert.equal(html.includes('name="robots" content="noindex"'), !published.length, url);
    if (!published.length) {
      assert.doesNotMatch(html, /verified ratings/);
      for (const name of category.selected_tools) assert.ok(html.includes(name), name);
    }
  }
});

test("each applicable fact links to its definition in the method", built, () => {
  const method = read("method/index.html");
  const { offerings, facts, byId } = loadDataset();
  for (const offering of offerings) {
    if (!facts.has(offering.id)) continue;
    const html = read(`tools/${offering.tool_id}/index.html`);
    const section = html.split(`id="${offering.id}"`)[1].split("</section>")[0];
    for (const field of byId.values()) {
      if (!field.applies_to.includes(offering.deployment)) continue;
      assert.ok(section.includes(`href="/method/#${field.id}"`), field.id);
      assert.ok(method.includes(`id="${field.id}"`), field.id);
      const { run, facts: answers } = facts.get(offering.id);
      const fact = answers[field.id];
      if (fact?.status !== "agreed") continue;
      for (const [vendor, answer] of Object.entries(fact.answers)) {
        if (!answer.supported || fact.agreed_by.includes(vendor)) continue;
        const evidence = `data/runs/${run}/checked/${offering.id}/${vendor}.json`;
        assert.ok(section.includes(evidence), evidence);
        assert.ok(fs.existsSync(path.join(root, "..", evidence)), evidence);
      }
    }
  }
});
