---
name: create-post-draft
description: Draft a new SEO/AEO-ready content item for this European SMB software decision toolbox — a new post/page draft such as a category guide, tool profile, vendor profile, comparison, alternative page, stack guide, methodology note, or agent workflow guide. Use when asked to create a brand-new content item or post draft in this repo. To improve an existing page, use revise-directory-post instead.
---

# Create Post Draft

This skill drafts **new** content items (post drafts). For editing existing pages, use `revise-directory-post`.

## Sources Of Truth

Do not restate rules that live elsewhere — read them:

- **Structure** (required frontmatter fields + required H2 sections per page type): the matching template in this skill's `assets/templates/`. Use it verbatim as the starting point.
- **Editorial contract** (voice, evidence, SEO/AEO, page contracts): `docs/style-guide.md` and `docs/content-model.md`.
- **Quality bar** (what the page must prove before it is done, incl. Agent Fit / GDPR / pricing / sovereignty enforcement): `docs/quality-checklist.md`.
- **Entities and sources**: `src/_data/` (tool/vendor IDs) and `src/_data/sources/` (source records).
- **Keyword ownership**: `docs/seo-keyword-map.md`.

## Workflow

### Before drafting (preconditions — do not skip)

1. Identify the content type and target route, then pick the matching template (see Template Selection).
2. Read `docs/content-model.md`, `docs/style-guide.md`, `docs/quality-checklist.md`, and the chosen template.
3. Confirm the entity exists in `src/_data/` and reuse its ID. Do not invent display-name references.
4. Confirm the route and `seo.primary_query` are registered in `docs/seo-keyword-map.md` with no conflict; add or fix the keyword-map row before drafting if needed.

### While drafting

5. Copy the template and fill it. Keep all required frontmatter and all required H2 sections from the template — a stub is not a draft.
6. Write answer-first for European SMB operators choosing software through the sovereignty, privacy, resilience, portability, and governed-automation lens.
7. Put a direct answer near the top (40–70 words). Use tables, lists, and question-shaped headings so answers are easy to extract.
8. Add `source_ids` for changeable factual claims — vendor jurisdiction, DPA/subprocessor status, hosting/data residency, license/open-source status, self-hosting, pricing, export depth, backup/recovery, security, and AI/agent claims. Every ID must exist in `src/_data/sources/`; create the source record first if none fits.
9. Cover sovereignty fit, privacy diligence, resilience/recovery, exportability, jurisdiction, setup burden, cost, lock-in, and agent/automation governance where relevant.

### Before done

10. Run the **Final Quality Gate** in `docs/quality-checklist.md`. Every item must pass.

## Template Selection

Templates live in this skill's `assets/templates/` (skill-relative — there is no repo-root `assets/`). They are the structural source of truth for each page type.

- `category-guide.md` → `src/content/categories/{slug}.md`
- `tool-profile.md` → `src/content/tools/{slug}.md`
- `vendor-profile.md` → `src/content/vendors/{slug}.md`
- `comparison.md` → `src/content/comparisons/{tool-a}-vs-{tool-b}.md`
- `alternative.md` → `src/content/alternatives/{tool}-alternative.md`
- `stack-guide.md` → `src/content/stacks/{slug}.md`
- `methodology-note.md` → `src/content/methodology/{slug}.md`
- `agent-workflow-guide.md` → agent workflows are defined as data in `src/_data/agent-workflows/{slug}.yaml` (narrative pages in `src/content/agent-workflows/` are not yet wired up; confirm the rendering path before drafting one).
