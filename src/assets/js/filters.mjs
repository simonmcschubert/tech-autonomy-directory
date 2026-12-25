// The browser and the MCP worker apply the same verified facts before ranking.
function valuesFor(field, value) {
  if (value == null || value === "unknown" || value === "not_applicable") return [];
  if (field.type === "list") {
    // The first research run included country detail, e.g. "EU (Germany)".
    const regions = Array.isArray(value) ? value : [value];
    return regions.map((region) => String(region).replace(/\s*\([^)]*\)$/, ""));
  }
  return [value];
}

export function optionsFor(field, offerings) {
  const values = offerings.flatMap((o) => valuesFor(field, o.facts[field.id]));
  return [...new Set(values)].sort();
}

export function matchesFilters(fields, facts, filters) {
  return Object.entries(filters).every(([id, wanted]) => {
    const field = fields.find((f) => f.id === id);
    if (!field) return false;
    const value = facts[id];
    if (field.type === "price") {
      return Number.isFinite(wanted) && wanted >= 0 && value?.currency === "EUR" &&
        Number.isFinite(value.amount) && value.amount <= wanted;
    }
    return typeof wanted === "string" && valuesFor(field, value)
      .some((v) => String(v).toLowerCase() === wanted.toLowerCase());
  });
}

const EUROPE = new Set("AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE IS LI NO CH".split(" "));

export function fit(offering, weights) {
  let sum = 0;
  let total = 0;
  for (const [area, result] of Object.entries(offering.areas)) {
    const weight = weights[area] ?? 1;
    if (!result.shown || weight <= 0) continue;
    sum += weight * result.score;
    total += weight;
  }
  return total ? sum / total : null;
}

// Compare the unrounded fit before applying a result limit or formatting percentages.
export function findOfferings(offerings, fields, args, weights) {
  return offerings
    .filter((o) => !args.category || (o.categories || [o.category]).includes(args.category))
    .filter((o) => !args.deployment || o.deployment === args.deployment)
    .filter((o) => !args.eu_headquarters || EUROPE.has(String(o.facts["info.hq_country"] || "").toUpperCase()))
    .filter((o) => (args.must_have || []).every((id) => o.facts[id] === "yes"))
    .filter((o) => matchesFilters(fields, o.facts, args.filters || {}))
    .map((o) => ({ o, fit: fit(o, weights) }))
    .sort((a, b) => (b.fit ?? -1) - (a.fit ?? -1) || a.o.label.localeCompare(b.o.label, "en"));
}
