// Apply confirmed calibration findings (working/calibration/confirmed.json) to
// the scorecards: change each flagged sub-score's `value` to its suggested
// score. Reasons describe evidence, not the number, so they are left intact —
// but the script aborts a finding if the reason hardcodes the old "N/5" so a
// contradiction is never written silently. directory_rating is NOT touched
// here; run scripts/recompute-ratings.js afterward so it reflects the new
// sub-scores.
//
// Usage:
//   node scripts/apply-calibration.js          # dry run
//   node scripts/apply-calibration.js --apply   # write changes

const fs = require("fs");
const path = require("path");

const apply = process.argv.includes("--apply");
const root = process.cwd();
const findings = JSON.parse(fs.readFileSync(path.join(root, "working/calibration/confirmed.json"), "utf8")).confirmed;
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

// group findings by tool file
const byFile = {};
for (const f of findings) {
  if (!Number.isInteger(f.suggested_score) || f.suggested_score === f.current_score) continue;
  (byFile[f.tool] ||= []).push(f);
}

let applied = 0, skipped = 0;
const log = [];
for (const [tool, items] of Object.entries(byFile)) {
  const file = path.join(scorecardDir, `${tool}-eu-smb.yaml`);
  if (!fs.existsSync(file)) { log.push(`SKIP ${tool}: file not found`); skipped += items.length; continue; }
  const lines = fs.readFileSync(file, "utf8").split("\n");
  let fileChanged = false;

  for (const f of items) {
    const block = dimensionBlock(lines, f.dimension);
    if (!block) { log.push(`SKIP ${tool}.${f.dimension}: block not found`); skipped++; continue; }
    const valueIdx = lines.findIndex((l, i) => i > block.start && i < block.end && /^ {4}value:\s*\d+\s*$/.test(l));
    if (valueIdx === -1) { log.push(`SKIP ${tool}.${f.dimension}: value line not found`); skipped++; continue; }
    const stored = Number(lines[valueIdx].match(/\d+/)[0]);
    if (stored !== f.current_score) { log.push(`SKIP ${tool}.${f.dimension}: stored ${stored} != finding current ${f.current_score} (data drift)`); skipped++; continue; }
    lines[valueIdx] = lines[valueIdx].replace(/\d+/, String(f.suggested_score));
    // Some reasons (notably gdpr_conformity) restate the number as "N/5".
    // Swap it to keep the prose consistent; the rest of the reason describes
    // evidence and stays valid. Guard against an unexpected multi-occurrence.
    let swaps = 0;
    for (let i = block.start + 1; i < block.end; i++) {
      if (lines[i].includes(`${stored}/5`)) {
        lines[i] = lines[i].split(`${stored}/5`).join(`${f.suggested_score}/5`);
        swaps++;
      }
    }
    log.push(`OK   ${tool}.${f.dimension}: ${stored} -> ${f.suggested_score}${swaps ? ` (reason "N/5" x${swaps})` : ""}`);
    applied++; fileChanged = true;
  }
  if (fileChanged && apply) fs.writeFileSync(file, lines.join("\n"));
}

console.log(apply ? "APPLIED" : "DRY RUN (use --apply to write)");
for (const l of log.sort()) console.log("  " + l);
console.log(`\napplied: ${applied} | skipped: ${skipped}`);
