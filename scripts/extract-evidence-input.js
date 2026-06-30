// Build the input for the evidence-backfill workflow: for every scorecard,
// collect the fact-based score dimensions that (a) still lack `evidence` and
// (b) are covered by the tool's source's claim_types. Writes one small file per
// tool under working/evidence/tools/<slug>.json (so each agent reads ~1 KB, not
// the whole catalog), plus working/evidence/full-manifest.json (the slug list)
// and working/evidence/full-input.json (combined, for scripts/apply-evidence.js).
//
// Idempotent by design: dimensions that already carry evidence are excluded, so
// re-running after a partial backfill yields only the work that remains.
//
// Usage: node scripts/extract-evidence-input.js

const fs = require("fs");
const path = require("path");
const { readYamlDir } = require("../lib/entities");

// Dimensions that can rest on a citable external fact -> the source claim_types
// that would support each. Subjective dimensions (modern_ui, ease_of_use, the
// agent_governance judgement) are intentionally excluded.
const FACT_DIMS = {
  gdpr_conformity: ["gdpr", "privacy", "dpa", "subprocessors", "processors", "data_protection", "hosting", "data_residency", "transfers", "vendor_jurisdiction", "security"],
  costs: ["pricing", "license"],
  agent_readiness: ["api"],
  agent_actionability: ["api"],
  agent_recovery: ["backup", "export", "recovery"],
  lock_in_risk: ["export", "api"],
};

const root = process.cwd();
const cards = readYamlDir(path.join(root, "src/_data/scorecards"), { attachFile: true });
const reviews = Object.fromEntries(readYamlDir(path.join(root, "src/_data/reviews")).map((r) => [r.id, r]));
const sources = Object.fromEntries(readYamlDir(path.join(root, "src/_data/sources")).map((s) => [s.id, s]));

const toolsDir = path.join(root, "working/evidence/tools");
fs.mkdirSync(toolsDir, { recursive: true });

const manifest = [];
const fullInput = [];
for (const card of cards) {
  const slug = path.basename(card.__file).replace("-eu-smb.yaml", "");
  const review = reviews[card.review_id];
  const sourceId = review && (review.source_ids || [])[0];
  const source = sourceId && sources[sourceId];
  if (!source) continue;
  const claimTypes = source.claim_types || [];

  const dims = [];
  for (const [dim, relevant] of Object.entries(FACT_DIMS)) {
    const score = card.scores[dim];
    if (!score || score.evidence) continue; // already done
    if (!claimTypes.some((t) => relevant.includes(t))) continue; // source can't support it
    dims.push({ dim, value: score.value, reason: (score.reason || "").replace(/\s+/g, " ").trim(), source_supports: true });
  }
  if (!dims.length) continue;

  const obj = { tool: slug, source: { id: sourceId, title: source.title, url: source.url, claim_types: claimTypes }, checked_at: review.reviewed_at, dims };
  fs.writeFileSync(path.join(toolsDir, `${slug}.json`), JSON.stringify(obj, null, 2));
  manifest.push(slug);
  fullInput.push(obj);
}

fs.writeFileSync(path.join(root, "working/evidence/full-manifest.json"), JSON.stringify(manifest));
fs.writeFileSync(path.join(root, "working/evidence/full-input.json"), JSON.stringify(fullInput, null, 2));
console.log(`tools still needing evidence: ${manifest.length} | dim-slots: ${fullInput.reduce((n, t) => n + t.dims.length, 0)}`);
