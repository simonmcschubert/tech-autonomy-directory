// Write generated per-score evidence + confidence into scorecards. Reads the
// accepted evidence (working/evidence/<set>-evidence.json: { tool: [{dim, claim,
// confidence}] }) and the matching input (working/evidence/<set>-input.json,
// for each tool's source_id and checked_at), and appends a `confidence:` line
// and an `evidence:` entry to each named dimension block. Idempotent: skips a
// dimension that already has evidence, so it never clobbers existing data.
//
// Usage:
//   node scripts/apply-evidence.js <set>           # dry run, e.g. <set>=pilot
//   node scripts/apply-evidence.js <set> --apply

const fs = require("fs");
const path = require("path");

const set = process.argv[2];
const apply = process.argv.includes("--apply");
if (!set) { console.error("usage: node scripts/apply-evidence.js <set> [--apply]"); process.exit(1); }

const root = process.cwd();
const evidence = JSON.parse(fs.readFileSync(path.join(root, `working/evidence/${set}-evidence.json`), "utf8"));
const input = JSON.parse(fs.readFileSync(path.join(root, `working/evidence/${set}-input.json`), "utf8"));
const meta = Object.fromEntries(input.map((t) => [t.tool, { source_id: t.source.id, checked_at: t.checked_at }]));
const scorecardDir = path.join(root, "src", "_data", "scorecards");

function dimensionBlock(lines, dimension) {
  const start = lines.findIndex((l) => new RegExp(`^ {2}${dimension}:\\s*$`).test(l));
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^ {2}[A-Za-z_]+:/.test(lines[i])) { end = i; break; }
  }
  return { start, end };
}

let applied = 0, skipped = 0;
const log = [];
for (const [tool, items] of Object.entries(evidence)) {
  if (!items.length) continue;
  const m = meta[tool];
  if (!m) { log.push(`SKIP ${tool}: no input metadata`); skipped += items.length; continue; }
  const file = path.join(scorecardDir, `${tool}-eu-smb.yaml`);
  if (!fs.existsSync(file)) { log.push(`SKIP ${tool}: file missing`); skipped += items.length; continue; }
  let lines = fs.readFileSync(file, "utf8").split("\n");
  let fileChanged = false;

  // Apply bottom-up so earlier insertions don't shift later block indices.
  const ordered = items
    .map((it) => ({ it, block: dimensionBlock(lines, it.dim) }))
    .filter((x) => x.block)
    .sort((a, b) => b.block.start - a.block.start);

  for (const { it } of ordered) {
    const block = dimensionBlock(lines, it.dim);
    if (!block) { log.push(`SKIP ${tool}.${it.dim}: block not found`); skipped++; continue; }
    const blockLines = lines.slice(block.start, block.end);
    if (blockLines.some((l) => /^ {4}evidence:/.test(l))) { log.push(`SKIP ${tool}.${it.dim}: already has evidence`); skipped++; continue; }
    const hasConfidence = blockLines.some((l) => /^ {4}confidence:/.test(l));
    const insert = [];
    if (!hasConfidence) insert.push(`    confidence: ${it.confidence}`);
    insert.push(`    evidence:`);
    insert.push(`      - source_id: ${m.source_id}`);
    insert.push(`        claim: ${JSON.stringify(it.claim)}`);
    insert.push(`        checked_at: ${m.checked_at}`);
    lines.splice(block.end, 0, ...insert);
    log.push(`OK   ${tool}.${it.dim}: +evidence${hasConfidence ? "" : ` +confidence(${it.confidence})`}`);
    applied++; fileChanged = true;
  }
  if (fileChanged && apply) fs.writeFileSync(file, lines.join("\n"));
}

console.log(apply ? "APPLIED" : "DRY RUN (use --apply to write)");
for (const l of log.sort()) console.log("  " + l);
console.log(`\napplied: ${applied} | skipped: ${skipped}`);
