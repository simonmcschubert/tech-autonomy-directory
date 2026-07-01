# Handoff

_Last updated: 2026-07-01 Europe/Berlin._

## TL;DR
Two workstreams are effectively complete and a third is blocked on owner input:

1. **Scoring accuracy & trust** — 6 of 7 roadmap items done and committed; the
   per-score evidence backfill is **complete (151/153 tools, 578 dim-items)**.
2. **Content reconciliation & the 6-guide sprint** — planning docs were
   reconciled against the real repo, and the last 6 missing guides were drafted,
   QA'd, validated, and published on 2026-07-01.
3. **Affiliate links + independence disclosure (#7)** — split out to
   `working/affiliate-and-disclosure-task.md`, **BLOCKED on the owner's
   commercial/affiliate policy.**

`main` is **3 commits ahead of `origin/main`** (this session's work) and **not
yet pushed**. Tree is clean; validate-data, validate-aeo, the Eleventy build,
and validate-links all pass.

## Scoring accuracy & trust — DONE
Roadmap in `working/done/scoring-improvements.md` (moved to done):
- **#1 Anchored rubrics** ✅ — `src/_data/rubrics.yaml`, page at `/methodology/scoring-rubrics/`, parity guard in `validate-data.js`.
- **#2 Per-score evidence + confidence** ✅ — mechanism + backfill complete.
- **#3 Inverse-scale display** ✅ — ↑/↓ direction labels driven by rubric `direction`.
- **#4 Derived `directory_rating`** ✅ — weighted formula in `lib/rating.js`, ±1 override enforced in `validate-data.js`, applied via `scripts/recompute-ratings.js`.
- **#5 Review freshness** ✅ — "Review due" + overdue flag (`isOverdue`).
- **#6 Calibration pass** ✅ — `working/calibration-report.md`; 48 corrections applied via `scripts/apply-calibration.js`, ratings recomputed.
- **#7 Independence disclosure** → `working/affiliate-and-disclosure-task.md` (blocked).

**Evidence backfill: complete.** 151/153 tools carry adversarially-verified,
source-linked evidence + confidence (578 dim-items). The two tools without
evidence (pipedrive/attio-style cases) have reasons that hold no citable
external fact — genuine non-facts, not gaps. Committed across the pilot,
batch-1, and batch-2 commits. If a future review adds citable facts, resume with
the scripts below.

### Scoring scripts
- `lib/rating.js` — directory_rating formula (weights + computeRating).
- `scripts/recompute-ratings.js` — recompute directory_rating after sub-score changes.
- `scripts/apply-calibration.js` — apply `working/calibration/confirmed.json`.
- `scripts/extract-evidence-input.js` — build evidence workflow inputs (idempotent; skips done dims).
- `scripts/apply-evidence.js <set> --apply` — write verified evidence into scorecards (idempotent; only writes verified results).

## Content reconciliation & 6-guide sprint — DONE (2026-07-01)
- **Reconciled stale planning docs** (commit `3dc70b6`): `working/content-plan.md`
  and `working/source-ids-content-task.md` were pointing at work that had
  already shipped. Corrected ~25 rows to Live, fixed 3 FOSS backlog bucket
  labels (buckets 3/12/14 are fully Published), and fixed the lead-enrichment
  agent-workflow route. Also wired `source_ids` into 4 tool profiles that were
  live without them (n8n, activepieces, nuclino, google-workspace).
- **Published 6 guides** (commit `a1a15dc`) — the last missing pieces in
  otherwise-published clusters:
  - `/guides/knowledge-base-export-backup-checklist/`
  - `/guides/workspace-admin-controls-checklist/`
  - `/guides/email-document-export-checklist/`
  - `/guides/when-should-smb-self-host-software/`
  - `/guides/open-source-business-software-checklist/`
  - `/guides/managed-cloud-vs-self-hosted-software/`
  Keyword-map rows 118–123 registered (no cannibalization). Claims sourced in
  prose to existing EU regulatory/standards records (GDPR, EDPB SME +
  controller/processor + transfer recommendations, ENISA SME, EU OSS Catalogue).
- **Marked them Live in the plan** (commit `af2a4e2`).

## Next unclaimed work (from `working/content-plan.md`)
In rough priority order:
- **Grow the 6 thin categories** toward publish threshold (file-storage,
  email-marketing, developer-platforms, ai-productivity, forms, cms-publishing) —
  each needs ~5 live tool profiles before its hub can publish credibly.
- **Remaining `PLANNED` agent-workflow pages** — keyword-map rows 54–56, 72–73,
  86, 96.
- **Affiliate/independence disclosure (#7)** — blocked on owner input (which
  vendors have affiliate/referral terms; confirmation of the editorial firewall).

## Gotchas
- Commit signing may fail in some environments → use `git -c commit.gpgsign=false commit`.
- `main` is **3 ahead of `origin/main`** and unpushed — push when ready.
- The changelog (`docs/changelog.md`) is for **system-level** changes only; new
  guides/tool profiles/category pages are routine content and deliberately do
  **not** go there.
- Reproducible workflow scratch (`working/evidence/tools/`, `*-input.json`,
  manifests, `working/calibration/data/`) is gitignored.
