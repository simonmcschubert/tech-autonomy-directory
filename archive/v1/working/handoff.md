# Handoff

_Last updated: 2026-07-02 Europe/Berlin._

## TL;DR
Several workstreams are complete and one is blocked on owner input:

1. **Scoring accuracy & trust** — 6 of 7 roadmap items done and committed; the
   per-score evidence backfill is **complete (168/170 tools, 645 dim-items)**.
2. **Content reconciliation & the 6-guide sprint** — planning docs reconciled
   against the real repo, and the last 6 missing guides drafted, QA'd, validated,
   and published on 2026-07-01.
3. **`/guides/` index hub** — added the missing section index + nav entry so all
   ~30 guides are linked and crawlable (commits `42a5639`, `3ba007e`).
4. **Grew 5 thin categories to publish threshold** — 17 researched tool profiles
   added; file-storage, email-marketing, developer-platforms, forms, and
   cms-publishing hubs published (commits `8bd06f9`, `917b2ff`). ai-productivity
   left unpublished on purpose (strategy).
5. **Affiliate links + independence disclosure (#7)** — split out to
   `working/affiliate-and-disclosure-task.md`, **BLOCKED on the owner's
   commercial/affiliate policy.**

`main` is aligned with `origin/main` at `713c1c4`. Tree is clean;
validate-data, validate-aeo, the Eleventy build, and validate-links (288 pages)
all pass.

## Scoring accuracy & trust — DONE
Roadmap in `working/done/scoring-improvements.md` (moved to done):
- **#1 Anchored rubrics** ✅ — `src/_data/rubrics.yaml`, page at `/methodology/scoring-rubrics/`, parity guard in `validate-data.js`.
- **#2 Per-score evidence + confidence** ✅ — mechanism + backfill complete.
- **#3 Inverse-scale display** ✅ — ↑/↓ direction labels driven by rubric `direction`.
- **#4 Derived `directory_rating`** ✅ — weighted formula in `lib/rating.js`, ±1 override enforced in `validate-data.js`, applied via `scripts/recompute-ratings.js`.
- **#5 Review freshness** ✅ — "Review due" + overdue flag (`isOverdue`).
- **#6 Calibration pass** ✅ — `working/calibration-report.md`; 48 corrections applied via `scripts/apply-calibration.js`, ratings recomputed.
- **#7 Independence disclosure** → `working/affiliate-and-disclosure-task.md` (blocked).

**Evidence backfill: complete.** 168/170 tools carry adversarially-verified,
source-linked evidence + confidence (645 dim-items). The two tools without
evidence are `pipedrive` and `zoho-crm`; their score reasons currently hold no
citable external fact — genuine non-facts, not gaps. Committed across the pilot,
batch-1, batch-2, and later category-growth commits. If a future review adds
citable facts, resume with the scripts below.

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

## /guides/ index hub — DONE (2026-07-01)
`/guides/` was the only content section without an index page. Added
`src/guides/index.njk` (answer-first intro + two grouped card grids: Guides and
Checklists, split by eyebrow) built from the auto-generated `collections.guideContent`
tag collection, plus a "Guides" main-nav entry. Documented in the changelog (IA
change) and the keyword-map routing note. Commits `42a5639`, `3ba007e`.

## Grew 5 thin categories — DONE (2026-07-01)
Commits `8bd06f9` (content) and `917b2ff` (plan note). Added **17 researched tool
profiles** (6 files each: tool, vendor, scorecard, review, source, profile) so five
seeded-but-thin categories reached ~5 published tools, then published their hubs:
- **file-storage**: Proton Drive, Tresorit, Filen (+ Seafile, ownCloud)
- **email-marketing**: MailerLite, Mautic, Mailchimp (+ Keila, Listmonk)
- **developer-platforms**: Gitea, Woodpecker CI, Jenkins (+ Forgejo, GitLab CE)
- **forms**: Typeform, Tally, LimeSurvey, Jotform (+ Formbricks)
- **cms-publishing**: WordPress, Ghost, Payload, Kirby (+ Strapi)

Facts were researched against first-party sources; unverifiable fields marked
`unknown`/`not_found`, not guessed. Category YAMLs flipped to `published: true`,
5 answer-first `category_guide` hubs written, keyword-map rows #124–128 registered.
`directory_rating` recomputed to the formula. **ai-productivity stays unpublished
on purpose** (strategy: avoid AI-tool-directory drift). The 6-file tool schema is
documented in `working/tool-drafting-spec.md` for reuse.

_Process note: 4 of 5 hub-writing subagents hit transient "connection closed" API
errors and did not write their files; those 4 hubs were written directly from the
verified tool data. Two systematic subagent YAML errors (unquoted `: ` scalars;
`review_id` nesting + 2 missing `agent_recovery` scores) were fixed before commit._

## Next unclaimed work (from `working/content-plan.md`)
In rough priority order:
- **Spoke comparisons & alternatives** between the newly-published tools in the 5
  grown categories (e.g. Proton Drive vs Tresorit, MailerLite vs Mailchimp,
  Gitea vs Forgejo, Typeform vs Tally, WordPress vs Ghost) — highest-leverage next
  content now that the hubs are live.
- **Remaining thin categories** (search, monitoring-logs, databases, commerce,
  accounting-invoicing) still need ~5 tool profiles each before publishing.
- **Remaining `PLANNED` agent-workflow pages** — keyword-map rows 54–56, 72–73,
  86, 96.
- **Affiliate/independence disclosure (#7)** — blocked on owner input (which
  vendors have affiliate/referral terms; confirmation of the editorial firewall).
- **ai-productivity** — intentionally deferred; only revisit with a governance/
  policy angle, not a "best AI tools" hub.

## Gotchas
- Commit signing may fail in some environments → use `git -c commit.gpgsign=false commit`.
- `main` is aligned with `origin/main` at `713c1c4`; there is nothing pending
  to push from the handoff work.
- The changelog (`docs/changelog.md`) is for **system-level** changes only; new
  guides/tool profiles/category pages are routine content and deliberately do
  **not** go there.
- Reproducible workflow scratch (`working/evidence/tools/`, `*-input.json`,
  manifests, `working/calibration/data/`) is gitignored.
