#!/usr/bin/env node
// Validate the v2 method and dataset. Exits non-zero on errors.
const { loadDataset } = require("../../lib/v2/method");

const errors = [];
const err = (msg) => errors.push(msg);
const data = loadDataset();
const { method, criteria, infoFields, categories, tools, facts } = data;

const areaIds = new Set(method.areas.map((a) => a.id));
const deployments = new Set(Object.keys(method.deployments));
const ids = new Set();
for (const f of [...criteria, ...infoFields]) {
  if (ids.has(f.id)) err(`field ${f.id}: duplicate id`);
  ids.add(f.id);
  if (!f.question) err(`field ${f.id}: missing question`);
  for (const d of f.applies_to || []) if (!deployments.has(d)) err(`field ${f.id}: unknown deployment ${d}`);
  if (!f.applies_to?.length) err(`field ${f.id}: applies_to is empty`);
}
for (const c of [...criteria, ...infoFields.filter((f) => f.type === "choice")]) {
  if (!areaIds.has(c.area)) err(`criterion ${c.id}: unknown area ${c.area}`);
  if (!c.values || !c.values.yes || !c.values.no) err(`criterion ${c.id}: needs at least yes and no definitions`);
  for (const v of Object.keys(c.values || {})) if (!["yes", "partial", "no"].includes(v)) err(`criterion ${c.id}: invalid value ${v}`);
}
for (const c of criteria) {
  if (![1, 2, 3].includes(c.weight)) err(`criterion ${c.id}: weight must be 1, 2 or 3`);
}
for (const f of infoFields) {
  if ("weight" in f) err(`filter ${f.id}: cannot have a weight`);
  if (!["choice", "country", "text", "list", "price"].includes(f.type)) err(`info field ${f.id}: invalid type ${f.type}`);
}
for (const area of method.areas) {
  for (const d of deployments) {
    if (!criteria.some((c) => c.area === area.id && c.applies_to.includes(d))) err(`area ${area.id}: no criteria apply to ${d}`);
  }
}
for (const preset of method.presets) {
  for (const key of Object.keys(preset.weights)) if (!areaIds.has(key)) err(`preset ${preset.id}: unknown area ${key}`);
}

const categoryIds = new Set(categories.map((c) => c.id));
const offeringIds = new Set();
for (const tool of tools) {
  if (!tool.id || !tool.name) err(`${tool.__file}: missing id or name`);
  if (!categoryIds.has(tool.category)) err(`tool ${tool.id}: unknown category ${tool.category}`);
  for (const id of tool.also_in || []) {
    if (!categoryIds.has(id) || id === tool.category) err(`tool ${tool.id}: invalid also_in category ${id}`);
  }
  if (!tool.vendor) err(`tool ${tool.id}: missing vendor`);
  if (!/^https?:\/\//.test(tool.homepage || "")) err(`tool ${tool.id}: homepage must be a URL`);
  if (!(tool.offerings || []).length) err(`tool ${tool.id}: no offerings`);
  for (const o of tool.offerings || []) {
    if (!o.id?.startsWith(`${tool.id}--`)) err(`offering ${o.id}: id must start with "${tool.id}--"`);
    if (offeringIds.has(o.id)) err(`offering ${o.id}: duplicate id`);
    offeringIds.add(o.id);
    if (!deployments.has(o.deployment)) err(`offering ${o.id}: unknown deployment ${o.deployment}`);
    if (!o.label) err(`offering ${o.id}: missing label`);
  }
}

const statuses = new Set(["agreed", "unresolved", "no_evidence", "not_applicable", "insufficient_vendors"]);
for (const [offeringId, record] of facts) {
  if (!offeringIds.has(offeringId)) err(`facts ${offeringId}: unknown offering`);
  for (const [fieldId, fact] of Object.entries(record.facts || {})) {
    const field = data.byId.get(fieldId);
    if (!field) {
      // The original test run retains its evidence for the retired question.
      if (record.method_version === "2.0.0-draft" && fieldId === "ai.sandbox") continue;
      err(`facts ${offeringId}: unknown field ${fieldId}`);
      continue;
    }
    if (!statuses.has(fact.status)) err(`facts ${offeringId}/${fieldId}: invalid status ${fact.status}`);
    if (fact.status === "agreed") {
      if (!(fact.evidence || []).length) err(`facts ${offeringId}/${fieldId}: agreed fact without evidence`);
      if ((fact.agreed_by || []).length < 2) err(`facts ${offeringId}/${fieldId}: agreed by fewer than two vendors`);
      if (field.values && !Object.hasOwn(field.values, fact.value)) err(`facts ${offeringId}/${fieldId}: invalid value ${fact.value}`);
    } else if (fact.value !== "unknown" && fact.value !== "not_applicable") {
      err(`facts ${offeringId}/${fieldId}: non-agreed fact must be unknown or not_applicable`);
    }
  }
}

if (errors.length) {
  console.error(`v2 validation failed with ${errors.length} error(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log(`v2 data valid: ${criteria.length} criteria, ${infoFields.length} info fields, ${categories.length} categories, ${tools.length} tools, ${offeringIds.size} offerings, ${facts.size} fact records.`);
