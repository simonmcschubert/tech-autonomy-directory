// Eleventy data for v2: the dataset from data/ with computed area scores.
// Templates and the JSON API read only this, so the site and the API agree.
const { loadDataset, toolCategories } = require("../../lib/v2/method");
const { areaScores } = require("../../lib/v2/scoring");

module.exports = function () {
  const data = loadDataset();
  const { method, criteria, infoFields, categories, tools, facts } = data;
  const questions = [...criteria, ...infoFields.filter((f) => f.type === "choice")];
  const attributes = infoFields.filter((f) => f.type !== "choice");
  const categoryById = new Map(categories.map((c) => [c.id, c]));

  const offerings = data.offerings.map((offering) => {
    const record = facts.get(offering.id) || null;
    const factMap = record ? record.facts : {};
    const areas = areaScores(method, criteria, offering.deployment, factMap);
    const fieldsFor = (items) =>
      items
        .filter((item) => item.applies_to.includes(offering.deployment))
        .map((item) => ({ ...item, fact: factMap[item.id] || { value: "unknown", status: "not_checked" } }));
    return {
      ...offering,
      category_label: categoryById.get(offering.category)?.label || offering.category,
      deployment_label: method.deployments[offering.deployment].label,
      checked: Boolean(record),
      checked_at: record?.checked_at || null,
      run: record?.run || null,
      prompt_version: record?.prompt_version || null,
      models: record?.models || {},
      method_version: method.version,
      research_method_version: record?.method_version || null,
      areas,
      criteria: fieldsFor(criteria),
      info: fieldsFor(infoFields)
    };
  });

  const toolsOut = tools.map((tool) => ({
    ...tool,
    category_label: categoryById.get(tool.category)?.label || tool.category,
    offerings: offerings.filter((o) => o.tool_id === tool.id)
  }));

  const categoriesOut = categories.map((category) => ({
    ...category,
    tools: toolsOut.filter((t) => toolCategories(t).includes(category.id))
  }));

  // Totals for the accuracy page and the home page.
  const totals = { tools: tools.length, offerings: offerings.length, checked: 0, facts: 0, agreed: 0, unresolved: 0, no_evidence: 0, high: 0, medium: 0 };
  for (const o of offerings) {
    if (!o.checked) continue;
    totals.checked += 1;
    // Older runs can include retired questions. Count only current, applicable fields.
    for (const { fact } of [...o.criteria, ...o.info]) {
      if (fact.status === "not_applicable" || fact.status === "not_checked") continue;
      totals.facts += 1;
      if (fact.status === "agreed") {
        totals.agreed += 1;
        totals[fact.confidence] = (totals[fact.confidence] || 0) + 1;
      } else if (fact.status in totals) totals[fact.status] += 1;
    }
  }

  // Compact records for the finder and the public API.
  const api = offerings.map((o) => ({
    id: o.id,
    tool: o.tool_id,
    name: o.tool_name,
    label: o.label,
    category: o.category,
    categories: o.categories,
    category_label: o.category_label,
    deployment: o.deployment,
    deployment_label: o.deployment_label,
    checked: o.checked,
    url: `/tools/${o.tool_id}/`,
    checked_at: o.checked_at,
    method_version: o.method_version,
    research_method_version: o.research_method_version,
    areas: Object.fromEntries(o.areas.map(({ area, score, coverage, shown, known, applicable }) =>
      [area, { score, coverage, shown, known, applicable }])),
    facts: Object.fromEntries([...o.criteria, ...o.info].map((f) => [f.id, f.fact.value]))
  }));

  // Full per-offering records for /api/v2/offerings/<id>.json and the MCP server.
  const apiFull = offerings.map((o) => ({
    id: o.id,
    tool: o.tool_id,
    name: o.tool_name,
    vendor: tools.find((t) => t.id === o.tool_id)?.vendor || null,
    homepage: tools.find((t) => t.id === o.tool_id)?.homepage || null,
    label: o.label,
    category: o.category,
    categories: o.categories,
    deployment: o.deployment,
    url: `/tools/${o.tool_id}/#${o.id}`,
    checked_at: o.checked_at,
    method_version: o.method_version,
    research_method_version: o.research_method_version,
    run: o.run,
    prompt_version: o.prompt_version,
    models: o.models,
    areas: o.areas.map(({ area, label, score, coverage, shown, applicable, known, items }) => ({ area, label, score, coverage, shown, applicable, known, items })),
    facts: Object.fromEntries([...o.criteria, ...o.info].map((f) => [f.id, f.fact]))
  }));

  const apiCategories = categoriesOut.map((c) => ({ id: c.id, label: c.label, status: c.status, tools: c.tools.map((t) => t.id) }));

  // Everything the finder script needs, inlined on /tools/.
  const finder = {
    offerings: api,
    areas: method.areas.map(({ id, label }) => ({ id, label })),
    presets: method.presets,
    minCoverage: method.scoring.min_coverage_to_show,
    filters: infoFields.map(({ id, type }) => ({ id, type }))
  };

  // CSV: one row per offering, area scores then one column per fact.
  const cell = (value) => {
    let text = value === null || value === undefined ? "" : Array.isArray(value) ? value.join("; ") : typeof value === "object" ? [value.currency, value.amount, value.plan].filter((x) => x !== undefined).join(" ") : String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const fieldIds = [...criteria, ...infoFields].map((f) => f.id);
  const header = ["id", "tool", "label", "category", "deployment", "checked_at", "method_version", "research_method_version", ...method.areas.map((a) => `score.${a.id}`), ...method.areas.map((a) => `coverage.${a.id}`), ...fieldIds];
  const rows = api.map((o) => [o.id, o.tool, o.label, o.category, o.deployment, o.checked_at, o.method_version, o.research_method_version, ...method.areas.map((a) => (o.areas[a.id].shown ? Math.round(o.areas[a.id].score * 100) / 100 : "")), ...method.areas.map((a) => Math.round(o.areas[a.id].coverage * 100) / 100), ...fieldIds.map((id) => o.facts[id] ?? "")]);
  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\n") + "\n";

  return { method, criteria, infoFields, questions, attributes, categories: categoriesOut, tools: toolsOut, offerings, totals, api, apiFull, apiCategories, finder, csv };
};
