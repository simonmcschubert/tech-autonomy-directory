---
name: create-directory-content
description: Create or revise SEO/AEO-ready content for this agent-first European SMB software directory. Use when asked to draft a new post/page, add a category guide, tool profile narrative, vendor profile, comparison, alternative page, stack guide, methodology note, or agent workflow guide in this repo.
---

# Create Directory Content

## Workflow

1. Identify the content type and target route.
2. Read `docs/content-model.md`, `docs/style-guide.md`, and the relevant template in `assets/templates/`.
3. Reuse existing entity IDs from `src/_data/` instead of inventing display-name references.
4. Draft answer-first content for European SMB operators choosing agent-ready workspace software.
5. Include SEO/AEO frontmatter:
   - `seo.primary_query`
   - `seo.secondary_queries`
   - `seo.search_intent`
   - `seo.target_question`
   - `seo.direct_answer`
   - `seo.schema_type`
   - `seo.reviewed_by`
   - `seo.last_updated`
   - `aeo.answer_summary`
   - `aeo.follow_up_questions`
6. Put a direct answer near the top of the body. Aim for 40-70 words.
7. Add tables, lists, and question-shaped headings where they make the answer easier to extract.
8. Include agent-readiness, governance, actionability, recovery, GDPR, setup burden, cost, and lock-in trade-offs where relevant.
9. Run `npm run check` after editing.

## Template Selection

Use one template from `assets/templates/`:

- `category-guide.md` for `src/content/categories/{slug}.md`
- `tool-profile.md` for `src/content/tools/{slug}.md`
- `vendor-profile.md` for `src/content/vendors/{slug}.md`
- `comparison.md` for `src/content/comparisons/{tool-a}-vs-{tool-b}.md`
- `alternative.md` for `src/content/alternatives/{tool}-alternative.md`
- `stack-guide.md` for `src/content/stacks/{slug}.md`
- `agent-workflow-guide.md` for `src/_data/agent-workflows/{slug}.yaml` plus generated workflow pages, or for narrative workflow content if added later.
- `methodology-note.md` for `src/content/methodology/{slug}.md`

## Writing Rules

- Start with the answer, not the background.
- Write for a busy operator, not a generic software buyer.
- Prefer specific recommendations over balanced filler.
- Do not certify GDPR compliance. Describe concrete evidence and diligence needs.
- Do not treat native AI features as agent readiness. Agent readiness depends on data quality, action surfaces, approval boundaries, auditability, and recovery.
- Keep factual claims source-backed or clearly framed as editorial judgment.
- Keep affiliate or commercial language separate from editorial scoring.

## Validation

Before finishing:

- Confirm frontmatter has required IDs and SEO/AEO fields.
- Confirm the target question is answered directly in the first section.
- Confirm related follow-up questions are present.
- Confirm internal links point to existing routes when possible.
- Run `npm run check`.
