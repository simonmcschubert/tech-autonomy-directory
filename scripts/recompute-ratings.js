// Recompute directory_rating for every scorecard from the roll-up formula in
// lib/rating.js and write it back. Surgical text edits only: it rewrites the
// `value:` line inside the directory_rating block, swaps the "N/5" in that
// block's reason, and adds/removes an override_reason — leaving all other YAML
// formatting (folded scalars, comments, field order) untouched.
//
// Usage:
//   node scripts/recompute-ratings.js          # dry run, prints planned changes
//   node scripts/recompute-ratings.js --apply   # write changes to disk
//
// Tools whose formula rating sits >1 above the current editorial value are
// clamped to formula-1 and given an override_reason (the formula's bounded
// override), because such a gap means the editor saw something the formula
// misses. These are printed for review.

const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { computeRating, OVERRIDE_LIMIT } = require("../lib/rating");

const apply = process.argv.includes("--apply");
const dir = path.join(process.cwd(), "src", "_data", "scorecards");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"));

const OVERRIDE_TEXT = "Self-hostable and strong on sovereignty and cost, but a narrow, single-purpose fit for most SMBs, so it is held one point below the formula to reflect its limited overall scope.";

// Extract the line range [start, end) of the directory_rating block.
function directoryRatingBlock(lines) {
  const start = lines.findIndex((l) => /^ {2}directory_rating:\s*$/.test(l));
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^ {2}[A-Za-z_]+:/.test(lines[i])) { end = i; break; }
  }
  return { start, end };
}

let changed = 0;
const overrides = [];
const summary = { up: 0, down: 0, same: 0, override: 0 };

for (const file of files) {
  const full = path.join(dir, file);
  const raw = fs.readFileSync(full, "utf8");
  const data = yaml.load(raw);
  const scores = data?.scores;
  const current = scores?.directory_rating?.value;
  const formula = computeRating(scores);
  if (formula === null || !Number.isInteger(current)) continue;

  let target = formula;
  let overrideReason = null;
  if (formula - current > OVERRIDE_LIMIT) {
    target = formula - OVERRIDE_LIMIT;
    overrideReason = OVERRIDE_TEXT;
    overrides.push(`${file}: editorial ${current} -> formula ${formula}, set to ${target} (override)`);
  }

  const lines = raw.split("\n");
  const block = directoryRatingBlock(lines);
  if (!block) continue;

  let fileChanged = false;
  for (let i = block.start + 1; i < block.end; i++) {
    if (/^ {4}value:\s*\d+\s*$/.test(lines[i]) && target !== current) {
      lines[i] = lines[i].replace(/\d+/, String(target));
      fileChanged = true;
    }
    if (lines[i].includes(`${current}/5`) && target !== current) {
      lines[i] = lines[i].replace(`${current}/5`, `${target}/5`);
      fileChanged = true;
    }
  }

  // Manage override_reason: add when overriding, remove when back on formula.
  const hasOverrideLine = (idx) => idx >= 0 && /^ {4}override_reason:/.test(lines[idx] || "");
  const valueIdx = lines.findIndex((l, idx) => idx > block.start && idx < block.end && /^ {4}value:/.test(l));
  const overrideIdx = lines.findIndex((l, idx) => idx > block.start && idx < block.end && /^ {4}override_reason:/.test(l));
  if (overrideReason && !hasOverrideLine(overrideIdx) && valueIdx !== -1) {
    lines.splice(valueIdx + 1, 0, `    override_reason: ${JSON.stringify(overrideReason)}`);
    fileChanged = true;
  } else if (!overrideReason && hasOverrideLine(overrideIdx)) {
    lines.splice(overrideIdx, 1);
    fileChanged = true;
  }

  if (fileChanged) {
    changed++;
    if (overrideReason) summary.override++;
    else if (target > current) summary.up++;
    else if (target < current) summary.down++;
    if (apply) fs.writeFileSync(full, lines.join("\n"));
  } else {
    summary.same++;
  }
}

console.log(apply ? "APPLIED" : "DRY RUN (use --apply to write)");
console.log(`files: ${files.length} | changed: ${changed} | up: ${summary.up} down: ${summary.down} override: ${summary.override} | unchanged: ${summary.same}`);
if (overrides.length) {
  console.log("\nBounded overrides (formula >1 above editorial value):");
  for (const o of overrides) console.log("  " + o);
}
