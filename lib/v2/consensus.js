// Turns independent vendor answers into publishable facts (method.yaml, consensus).
//
// An answer is "supported" when its value is known and at least one of its quotes
// was found on the cited page by lib/v2/quotes.js. Rules:
//   2 vendors in the run: both supported answers must agree.
//   3+ vendors: at least two supported answers must agree; full agreement gives
//               high confidence, a dissent gives medium.
//   Everything else is published as unknown, with status unresolved (vendors
//   disagree) or no_evidence (nobody found supported evidence).

const CORPORATE_SUFFIXES = /\b(inc|incorporated|ltd|limited|gmbh|ag|sa|sas|sarl|llc|plc|corp|corporation|co|se|bv|nv|oy|ab|as|aps|srl|spa|kg|ug)\b/g;

function canonicalText(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(CORPORATE_SUFFIXES, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Region names and codes in list answers (info.data_regions) -> region codes.
// EU and EEA member states count as "EU": the method cares whether data can stay
// in the EU/EEA, not in which member state.
const EU_EEA = "at be bg hr cy cz dk ee fi fr de gr hu ie it lv lt lu mt nl pl pt ro sk si es se is li no".split(" ");
const EU_NAMES = ["austria", "belgium", "bulgaria", "croatia", "cyprus", "czechia", "czech republic", "denmark", "estonia", "finland", "france", "germany", "greece", "hungary", "ireland", "italy", "latvia", "lithuania", "luxembourg", "malta", "netherlands", "poland", "portugal", "romania", "slovakia", "slovenia", "spain", "sweden", "iceland", "liechtenstein", "norway"];
const REGION_ALIASES = {
  "united kingdom": "UK", uk: "UK", gb: "UK", "great britain": "UK",
  switzerland: "CH", ch: "CH",
  "united states": "US", usa: "US", us: "US", "united states of america": "US",
  canada: "CA", ca: "CA", australia: "AU", au: "AU", japan: "JP", jp: "JP",
  india: "IN", in: "IN", singapore: "SG", sg: "SG", brazil: "BR", br: "BR"
};
function regionKey(item) {
  const text = String(item).replace(/\(.*?\)/g, " ").trim().toLowerCase().replace(/\s+/g, " ");
  if (EU_EEA.includes(text) || EU_NAMES.includes(text) || /^(eu|eea|europe|european union)\b/.test(text)) return "EU";
  return REGION_ALIASES[text] || text.toUpperCase();
}

// A comparable key for a value, by field type. Values that should count as the
// same answer must produce the same key.
function valueKey(field, value) {
  if (value === null || value === undefined) return null;
  if (!field.type || field.type === "choice") return String(value);
  switch (field.type) {
    case "country":
      return String(value).trim().toUpperCase();
    case "list":
      return [...new Set((Array.isArray(value) ? value : [value]).map(regionKey))].sort().join("|");
    case "price": {
      if (value === "none") return "none";
      if (!Number.isFinite(value.amount) || value.amount < 0 || !/^[a-z]{3}$/i.test(value.currency || "")) return null;
      // Bucket amounts so small rounding differences agree (within ~5%).
      const bucket = value.amount === 0 ? "free" : Math.round(Math.log(value.amount) / Math.log(1.05));
      return `${value.currency.toUpperCase()}:${bucket}`;
    }
    default: {
      // "none", "None (independent, listed)" and similar all mean none.
      const text = canonicalText(value);
      return /^(none|no parent|n a)\b/.test(text) ? "none" : text;
    }
  }
}

// Some agents write a list or price as JSON text ('["EU"]'). Read it as the value
// it spells out; anything that is not JSON stays as answered.
function readValue(field, value) {
  if (!["list", "price"].includes(field.type) || typeof value !== "string" || !/^\s*[[{]/.test(value)) return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

function isKnown(field, value) {
  if (value === undefined || value === null || value === "unknown") return false;
  if (field.values) return typeof value === "string" && Object.hasOwn(field.values, value);
  if (!field.type) return ["yes", "partial", "no"].includes(value);
  return true;
}

function foundEvidence(answer) {
  // Keep the full checks for the audit, but only publish quotes within the brief's limit.
  return Array.isArray(answer.evidence) ? answer.evidence.filter((item) =>
    item?.check?.status === "found" && typeof item.quote === "string" && Array.from(item.quote).length <= 300
  ) : [];
}

// answersByVendor: { vendor: { fieldId: { value, evidence: [{ url, quote, check }] } } }
function decideField(field, deployment, answersByVendor) {
  if (!(field.applies_to || []).includes(deployment)) {
    return { value: "not_applicable", status: "not_applicable" };
  }
  const vendors = Object.keys(answersByVendor);
  const audit = {};
  const supported = [];
  for (const vendor of vendors) {
    const answer = answersByVendor[vendor][field.id] || { value: "unknown" };
    const value = readValue(field, answer.value);
    const evidence = foundEvidence(answer);
    const ok = isKnown(field, value) && evidence.length > 0;
    audit[vendor] = { value: value ?? "unknown", supported: ok };
    if (ok) supported.push({ vendor, key: valueKey(field, value), value, evidence });
  }
  if (vendors.length < 2) {
    return { value: "unknown", status: "insufficient_vendors", answers: audit };
  }
  const groups = new Map();
  for (const item of supported) {
    if (item.key === null) continue;
    if (!groups.has(item.key)) groups.set(item.key, []);
    groups.get(item.key).push(item);
  }
  const best = [...groups.values()].sort((a, b) => b.length - a.length)[0] || [];
  const needed = 2;
  const agreed = vendors.length === 2 ? best.length === 2 : best.length >= needed;
  if (!agreed) {
    return { value: "unknown", status: supported.length ? "unresolved" : "no_evidence", answers: audit };
  }
  const seen = new Set();
  const evidence = [];
  for (const item of best) {
    for (const ev of item.evidence) {
      const key = `${ev.url}\n${ev.quote}`;
      if (seen.has(key)) continue;
      seen.add(key);
      evidence.push({ url: ev.url, quote: ev.quote, found_via: ev.check.via, page_sha256: ev.check.sha256, vendor: item.vendor });
    }
  }
  return {
    value: best[0].value,
    status: "agreed",
    confidence: best.length === vendors.length ? "high" : "medium",
    agreed_by: best.map((item) => item.vendor),
    answers: audit,
    evidence
  };
}

function decideOffering(fields, deployment, answersByVendor) {
  const facts = {};
  for (const field of fields) facts[field.id] = decideField(field, deployment, answersByVendor);
  return facts;
}

module.exports = { decideField, decideOffering, valueKey, canonicalText };
