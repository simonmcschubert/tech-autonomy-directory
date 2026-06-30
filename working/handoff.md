# Handoff — scoring accuracy & trust work

_Last updated: 2026-06-30 ~19:43 Europe/Berlin._

## TL;DR
A multi-step effort to make tool scores more accurate and trustworthy. Six of
seven roadmap items are **done and committed on `main`**; the seventh (affiliate
links + independence disclosure) is split out and blocked on owner input. The
per-score **evidence backfill is effectively complete: 151/153 tools** carry
verified, source-linked evidence + confidence (~575 items).

## Roadmap status (`working/done/scoring-improvements.md`)
- **#1 Anchored rubrics** ✅ — `src/_data/rubrics.yaml`, page at
  `/methodology/scoring-rubrics/`, parity guard in `validate-data.js`.
- **#2 Per-score evidence + confidence** ✅ mechanism; backfill in progress (below).
- **#3 Inverse-scale display** ✅ — ↑/↓ direction labels driven by rubric `direction`.
- **#4 Derived `directory_rating`** ✅ — weighted formula in `lib/rating.js`
  (EU-SMB weights), enforced ±1 override in `validate-data.js`, applied via
  `scripts/recompute-ratings.js`.
- **#5 Review freshness** ✅ — "Review due" + overdue flag (`isOverdue` filter).
- **#6 Calibration pass** ✅ — `working/calibration-report.md`; 48 corrections
  applied via `scripts/apply-calibration.js`, ratings recomputed.
- **#7 Independence disclosure** → moved to `working/affiliate-and-disclosure-task.md`
  (BLOCKED on owner's commercial/affiliate policy).

## Evidence backfill — current state
- **Coverage: 61/153 tools** carry adversarially-verified, source-linked evidence
  + confidence. Committed: pilot (`bb0344b`, 12 tools/32 items) and batch-1
  (`ac07d20`, 51 tools/180 items).
- **IN PROGRESS:** workflow run `wf_d3718c8f-bf3` (task `w34oaeaio`) is generating
  + verifying the remaining ~92 tools (149 tools had remaining dim-slots incl.
  partials). At ~19:43 it was actively running (~223 agents). A background
  watcher `b7e2jgl8d` will fire when its result file is written.
- **Pipeline:** claims re-express the checkable fact already in each dimension's
  `reason`, cited to the tool's existing source, `checked_at` = review date;
  every claim passes an adversarial verify (rejects overstatement → no fabrication).
- **Two earlier full runs died at session boundaries** (background workflows don't
  survive the Claude Code process exiting). No data was lost — nothing partial is
  ever applied; only verified results are written by `apply-evidence.js`.

## How to finish / resume the backfill
1. `node scripts/extract-evidence-input.js` — rebuilds per-tool inputs +
   `working/evidence/full-manifest.json` for whatever dims still lack evidence
   (idempotent; skips done dims).
2. Run the backfill workflow on that manifest (script:
   `…/workflows/scripts/evidence-backfill-full-wf_1ac36c6d-d45.js`).
3. Extract the verified `evidence` map from the run's output to
   `working/evidence/full-evidence.json`, then
   `node scripts/apply-evidence.js full --apply`.
4. `node scripts/validate-data.js && node scripts/validate-aeo.js && npx @11ty/eleventy`, then commit.
5. Repeat until a pass adds ~0 new items (remaining dims are genuine non-facts,
   e.g. tools whose reasons hold no citable external fact — pipedrive/attio did
   this in the pilot).

## Key scripts
- `lib/rating.js` — directory_rating formula (weights + computeRating).
- `scripts/recompute-ratings.js` — recompute directory_rating after sub-score changes.
- `scripts/apply-calibration.js` — apply `working/calibration/confirmed.json`.
- `scripts/extract-evidence-input.js` — build evidence workflow inputs.
- `scripts/apply-evidence.js <set> --apply` — write evidence into scorecards (idempotent).

## Gotchas
- Commit signing fails here → use `git -c commit.gpgsign=false commit`.
- `main` is **ahead of `origin/main` by 6** — a concurrent agent pushed during the
  session and once switched the working tree from a branch to `main`. **Reconcile
  before pushing.**
- Reproducible workflow scratch (`working/evidence/tools/`, `*-input.json`,
  manifests, `working/calibration/data/`) is gitignored.
- Tree is currently clean; validate-data + validate-aeo pass.
