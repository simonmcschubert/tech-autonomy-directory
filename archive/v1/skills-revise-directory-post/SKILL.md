---
name: revise-directory-post
description: Revise and improve an existing post, draft, comparison, alternative page, category guide, tool profile, vendor profile, stack guide, methodology note, or agent workflow guide in the European SMB software directory. Use when asked to edit existing directory content for editorial quality, SEO/AEO fit, evidence, recommendations, structure, style-guide compliance, or publish readiness. To draft a brand-new page, use create-post-draft instead.
---

# Revise Directory Post

This skill improves **existing** directory pages. To draft a new page, use `create-post-draft`.

## Sources Of Truth

Read these before editing — they are authoritative; do not re-derive their rules:

- **Editorial contract** (voice, answer-first structure, SEO/AEO, evidence, page-type rules, Draft Improvement Guideline, Editorial Review Checklist): `docs/style-guide.md`. Read it completely.
- **Page contracts** (when the page type or content contract is unclear): `docs/content-model.md`.
- **Quality bar** (the shared gate every page must pass, incl. Agent Fit / GDPR / pricing / sovereignty enforcement): `docs/quality-checklist.md`.
- **Scorecard model** (required for tool profiles): `docs/data-model.md` and `docs/data/frontmatter.md`, especially the Scorecard sections.
- **Structure** (required frontmatter + H2 sections per type): the matching template in `../create-post-draft/assets/templates/`.

## Workflow

1. Identify the target file, page type, route, primary query, target question, reader decision, and current recommendation.
2. Read the full existing post before changing it.
3. If the page is a tool profile, locate the matching tool entity, scorecard in `src/_data/scorecards/`, review record, and source records before editing. A tool-profile revision is incomplete until the scorecard exists and has been updated to match the revised verdict.
4. Compare it against `docs/style-guide.md` — especially Core Standard, Audience, Editorial Position, Voice, Human-Written Quality, Search Intent, Answer-First Structure, Page-Level SEO Requirements, AEO Requirements, Evidence And Sources, Recommendations, Comparison Tables, Page Type Rules, Draft Improvement Guideline, and the Editorial Review Checklist.
5. Revise the article directly. Do not stop at notes unless the user explicitly asks for critique only.
6. Preserve valid frontmatter, entity IDs, internal links, source lists, and structured-content patterns already used by the repo.
7. Tighten the direct answer near the top so it answers the target question in 40–70 words where the page type expects it.
8. Make the recommendation decisive: name the best choice, best-fit reader, main reason, main caveat, avoid-if condition, and a relevant alternative.
9. Replace generic feature summaries with operational judgment for European SMBs: setup burden, admin effort, cost, GDPR diligence, agent readiness, agent governance, recovery, lock-in, and adoption risk.
10. Add at least one high-value insight or non-obvious trade-off a reader would not get from vendor pages, and cut filler that could fit any software article.
11. Verify every factual buying claim against primary sources already cited or available in repo data. If a claim is unsupported, source it, soften it, or remove it.
12. For tool profiles, update the scorecard values and reasons when the revision changes the recommendation, evidence, pricing posture, GDPR diligence, agent fit, complexity, lock-in, or cost judgment. Keep `review_id`, review date, and source coverage aligned with the revised claims; add or update the scorecard if it is missing. Score each of the ten sub-dimensions against the anchored rubric in `src/_data/rubrics.yaml` (published at `/methodology/scoring-rubrics/`) so a number is defensible, not vibes.
13. Do **not** hand-score `directory_rating` — it is derived from the ten sub-dimensions by the formula in `lib/rating.js`. After changing any sub-score, run `node scripts/recompute-ratings.js --apply` to refresh it (preview without `--apply` first), and make sure the directory_rating reason text matches the resulting number. Only override the computed rating when overall fit genuinely differs from the arithmetic, by at most 1 point, and only with a `directory_rating.override_reason`; the build enforces this.
14. Where a score rests on a checkable fact, attach per-score `evidence` (`{ source_id, claim, checked_at }`, `source_id` must be a real source) so the reader can see which source backs that dimension. Set `confidence` (`high`/`medium`/`low`) when evidence is thin rather than implying false precision. Both fields are optional and per score — see the Scorecard section of `docs/data-model.md`.
15. Improve headings, tables, and lists so they are extractable by answer engines and useful to busy operators.
16. Ensure `seo.*` and `aeo.*` fields match the visible article after revision.
17. Confirm the revision passes the **Final Quality Gate** in `docs/quality-checklist.md`.

## Editing Rules

- Keep the page's purpose unless the current draft conflicts with the style guide or content model.
- Prefer tight rewrites over adding length. Keep language plain, specific, and calm.
- Use primary vendor documentation for product, pricing, security, privacy, API, and integration claims.
- Do not certify GDPR compliance. Describe concrete evidence and diligence needs.
- Do not invent new entity IDs. Reuse `src/_data/` IDs and existing routes.
- Keep commercial language separate from editorial scoring.
- Every tool profile must ship with an updated scorecard. Do not leave the rendered tool page in the "No scorecard has been added yet" state, and do not let score reasons contradict the article's current recommendation or evidence.
- Leave unrelated files and unrelated user changes untouched.
