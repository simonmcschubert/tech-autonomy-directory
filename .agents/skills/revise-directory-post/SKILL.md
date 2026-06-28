---
name: revise-directory-post
description: Revise and improve an existing post, draft, comparison, alternative page, category guide, tool profile, vendor profile, stack guide, methodology note, or agent workflow guide in the European SMB software directory. Use when Codex is asked to edit existing directory content for editorial quality, SEO/AEO fit, evidence, recommendations, structure, style-guide compliance, or publish readiness.
---

# Revise Directory Post

## Required Reference

Before editing, read `docs/style-guide.md` completely. Use it as the source of truth for voice, answer-first structure, SEO/AEO requirements, evidence standards, page-type rules, the Draft Improvement Guideline, and the Editorial Review Checklist.

When the post's page type or content contract is unclear, also read `docs/content-model.md`.

## Workflow

1. Identify the target file, page type, route, primary query, target question, reader decision, and current recommendation.
2. Read the full existing post or draft before changing it.
3. Compare the draft against `docs/style-guide.md`, especially:
   - Core Standard
   - Audience
   - Editorial Position
   - Voice
   - Human-Written Quality
   - Search Intent
   - Answer-First Structure
   - Page-Level SEO Requirements
   - AEO Requirements
   - Evidence And Sources
   - Recommendations
   - Comparison Tables
   - Page Type Rules
   - Draft Improvement Guideline
   - Editorial Review Checklist
4. Revise the article directly. Do not stop at notes unless the user explicitly asks for critique only.
5. Preserve valid frontmatter, entity IDs, internal links, source lists, and structured content patterns already used by the repo.
6. Add or tighten the direct answer near the top so it answers the target question in 40-70 words where the page type expects it.
7. Make the recommendation more decisive: name the best choice, best-fit reader, main reason, main caveat, avoid-if condition, and relevant alternative.
8. Replace generic feature summaries with operational judgment for European SMBs: setup burden, admin effort, cost, GDPR diligence, agent readiness, agent governance, recovery, lock-in, and adoption risk.
9. Add at least one high-value insight or non-obvious trade-off the reader would not get from vendor pages.
10. Cut filler that could fit any software article.
11. Verify every factual buying claim against primary sources already cited in the page or available in repo data. If a claim is unsupported, source it, soften it, or remove it.
12. Improve headings, tables, and lists so they are extractable by answer engines and useful to busy operators.
13. Ensure metadata, `seo.*`, and `aeo.*` fields match the visible article after revision.
14. Run `npm run check` after editing.

## Quality Gate

Do not consider the revision complete until all of these are true:

- The first screen answers the main query directly.
- The article has a clear point of view, not a balanced summary.
- The recommendation is specific enough to change a buyer's shortlist or next step.
- The European SMB lens is visible and practical.
- Agent readiness is not confused with native AI features.
- Best-for and avoid-if guidance are present where relevant.
- At least one hidden trade-off is explained.
- Factual claims that affect buying decisions are sourced or clearly framed as editorial judgment.
- Headings describe real questions, verdicts, trade-offs, or decision points.
- Tables compare decision criteria rather than padding the page.
- Internal links support the next decision.
- Frontmatter and visible content agree.
- Structured data claims match visible content.
- The prose sounds edited by a human and contains no generic SEO filler.

## Editing Rules

- Keep the existing page's purpose unless the current draft conflicts with the style guide or content model.
- Prefer tight rewrites over adding length.
- Keep language plain, specific, and calm.
- Use primary vendor documentation for product, pricing, security, privacy, API, and integration claims.
- Do not certify GDPR compliance. Describe concrete evidence and diligence needs.
- Do not invent new entity IDs. Reuse `src/_data/` IDs and existing routes.
- Keep commercial language separate from editorial scoring.
- Leave unrelated files and unrelated user changes untouched.
