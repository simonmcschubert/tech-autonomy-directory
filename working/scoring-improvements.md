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

## 2. Per-score evidence, not just per-review
Move/duplicate sourcing down to each score: `evidence: [{source_id, claim,
checked_at}]`. Lets a reader see which source backs which dimension — "here's the
checklist, verify it yourself" instead of "trust our judgment". Extend scorecard
schema + validation + `score-list.njk` rendering.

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

## 4. Make `directory_rating` explainable
Decide and state whether overall is a weighted roll-up of sub-scores or an
independent holistic call. If roll-up, publish the weights (EU-SMB lens justifies
weighting GDPR + lock-in heavier). Document on methodology hub.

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

## 6. Consistency / calibration pass
Periodic cross-tool calibration against the rubrics (#1): "show every tool scored
4 on agent_readiness and confirm they're comparable". Natural fit for a Workflow
fan-out using the anchored rubrics as the shared standard.

## 7. Independence disclosure
One paragraph on the methodology hub: how tools are selected, whether any links
are affiliate/sponsored, and that scoring is not pay-to-play. (Disclosures data
already exists in `src/_data/disclosures/`; surface the policy.)
