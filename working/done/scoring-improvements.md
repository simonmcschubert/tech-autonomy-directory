# Scoring improvements — accuracy & trust

Goal: make the 11-dimension tool scorecards more **accurate** (reproducible, less
single-reviewer drift) and more **trustworthy** (verifiable, honest about
uncertainty and freshness). Ordered by leverage.

Current state (for reference):
- Scores live in `src/_data/scorecards/*.yaml`, 11 dimensions, 1–5, each with a
  free-text `reason`. Required dimensions enforced in `scripts/validate-data.js`
  (`requiredScoreDimensions`).
- Methodology notes in `src/content/methodology/*.md` describe *what* each
  dimension measures, but define no level-by-level criteria.
- Sourcing is attached at the **review** level (`review.source_ids`), not per score.
- `complexity`, `lock_in_risk`, `costs` are inverse-scale (higher = worse) but
  render as plain `X/5`, same as the "higher = better" dimensions.

---

## 1. Anchored rubrics — define what each 1–5 level means  ✅ DONE
Publish a 5-level rubric per dimension where each level is a set of observable,
checkable conditions, plus an explicit scale direction. Turns subjective numbers
into reproducible ones, makes scores explainable by construction, and lets the
AI agent apply them consistently across the corpus on every review.

**Delivered:**
- `src/_data/rubrics.yaml` — anchored criteria + `direction` for all 11 dimensions.
- `src/_data/rubrics.js` — Eleventy data loader (mirrors `toolFilters.js`).
- `src/methodology/scoring-rubrics.njk` — rendered reference page at
  `/methodology/scoring-rubrics/`.
- `scripts/validate-data.js` — guard so rubric keys and `requiredScoreDimensions`
  cannot drift.
- Linked from the methodology hub.

## 2. Per-score evidence, not just per-review  ✅ DONE
Optional per-score `evidence: [{source_id, claim, checked_at}]` ties a specific
dimension to the source backing it — "here's the checklist, verify it yourself"
instead of "trust our judgment". Strictly optional: existing scorecards without
it stay valid and render unchanged.

**Delivered:**
- `scripts/validate-data.js` — when `evidence` is present, each entry must have a
  real `source_id` (cross-checked against the id set), a `claim`, and `checked_at`.
- `src/_includes/components/score-list.njk` — renders each evidence entry as the
  claim + a link to the source + the checked date.
- `src/assets/css/main.css` — `.score-evidence*`.
- `src/_data/scorecards/activepieces-eu-smb.yaml` — reference example: evidence +
  confidence on gdpr_conformity, agent_readiness, costs, using the tool's existing
  source.
- Docs: `docs/data-model.md` Scorecard section documents the optional `evidence`
  and `confidence` fields and the rubric link.
- Skill: `revise-directory-post/SKILL.md` now instructs authors to score against
  the rubric and attach per-score evidence/confidence.

Corpus-wide backfill of evidence remains editorial work (one source-checked claim
per dimension per tool); the mechanism and the reference example are in place.

## 3. Fix inverse-scale display  ✅ DONE
`complexity` / `lock_in_risk` / `costs` rendered identically to higher-is-better
dimensions, so "Costs 4/5" was ambiguous. Chose to label direction (keeps the
data and methodology meaning intact) rather than re-normalize and re-score the
whole corpus. The label is driven by the `direction` field in `rubrics.yaml`.

**Delivered:**
- `src/_includes/components/score-list.njk` — each score now shows "↑ higher is
  better" / "↓ lower is better", read from `rubrics.dimensions[key].direction`.
- `src/tools/index.njk` — tool-card "Lock-in" score carries a ↓ marker with a
  title explaining it is a risk.
- `src/assets/css/main.css` — `.score-direction` and `.tool-card__scores .score-dir`.
- Agent-score grid in `tool.njk` left unchanged (its 4 dimensions are all
  higher-is-better).

## 4. Make `directory_rating` explainable  ✅ DONE
Empirical finding: the hand-assigned `directory_rating` was already ≈ a rounded
mean of the direction-normalized sub-scores (71% exact, ~100% within ±1). So we
formalized it as a **weighted roll-up** with the EU-SMB weighting, plus a bounded
±1 editorial override (chosen by the user).

**Decision:** EU-SMB weights (GDPR 3, lock-in 2.5, costs 2, agent_readiness 2,
governance/actionability/recovery/ease/complexity 1.5, Modern UI 0.5);
burden dims flipped (`6 - value`); rounded to 1–5. Editor may override by ≤1 with
an `override_reason`; build fails otherwise.

**Delivered:**
- `lib/rating.js` — single source for weights + `computeRating()`.
- `scripts/validate-data.js` — enforces |stored − formula| ≤ 1, requires
  `override_reason` for any deviation, rejects stale override reasons.
- `scripts/recompute-ratings.js` — applies the formula across all scorecards
  (surgical YAML edits; dry-run by default, `--apply` to write).
- `src/_data/rubrics.js` + `scoring-rubrics.njk` — publish the weights table and
  override policy at `/methodology/scoring-rubrics/`.
- `score-list.njk` + `main.css` — render `override_reason` on the profile.
- Recomputed all 153 scorecards: 32 up, 10 down, 108 unchanged, 3 bounded
  overrides (etherpad/logseq/stackstorm: niche self-host tools held at 3, one
  below their formula 4, with a stated reason).
- Docs: `docs/data-model.md`; Skill: `revise-directory-post/SKILL.md` (don't
  hand-score directory_rating; run the recompute script).

## 5. Surface freshness + confidence  ✅ DONE (freshness) / mechanism ready (confidence)
Show `reviewed_at` / `next_review_due` on profiles and flag overdue scores. Add a
per-score `confidence` (high/medium/low by evidence strength) so thin evidence is
admitted rather than implying false precision.

**Delivered:**
- `.eleventy.js` — `isOverdue` filter (build-time date comparison).
- `src/tools/tool.njk` — adds a "Review due" row and a "review overdue" flag when
  `next_review_due` has passed. The review data already exists corpus-wide, so
  this lights up on every profile with no backfill. (No reviews are overdue as of
  2026-06-30, so nothing is falsely flagged yet.)
- `src/_includes/components/score-list.njk` — renders an optional per-score
  `confidence` badge **when present**.
- `scripts/validate-data.js` — `confidence` is optional, but must be high/medium/low.
- `src/assets/css/main.css` — `.score-confidence*` and `.review-flag--overdue`.

Confidence values are intentionally **not** populated: assigning them is an
editorial judgement per score, not something to fabricate in bulk. The mechanism
is ready for the next review pass to fill in.

## 6. Consistency / calibration pass  ✅ DONE (pass run; applying fixes is editorial)
Ran a Workflow fan-out: one finder per editorial dimension flagged scores that
don't match the rubric or peers, then a second agent adversarially re-checked
each. Reusable: rebuild inputs with the extract step, re-run the workflow.

**Result:** 48 confirmed miscalibrations (from 118 flagged), 9 dimensions, 22
high / 23 medium / 3 low. Report: `working/calibration-report.md`; machine-
readable: `working/calibration/confirmed.json`.

**Headline systemic issue:** GDPR conformity score compression — several
self-hosted tools scored 5/5 while their own reason says "no DPA / no
subprocessor list", which the rubric reserves for level 4. They belong at 4.

**Applied** (owner approved all 48): `scripts/apply-calibration.js --apply`
changed the 48 sub-score values (swapping the "N/5" in the 11 GDPR reasons that
restate the number), then `scripts/recompute-ratings.js --apply` recomputed
directory_rating (7 shifted; stackstorm's override dropped as its formula moved).
All checks pass. directory_rating itself needs no calibration (derived).

## 7. Independence disclosure → moved
Tracked together with affiliate-link implementation in
`working/affiliate-and-disclosure-task.md` (blocked on the owner's commercial
policy).
