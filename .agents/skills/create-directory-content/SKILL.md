---
name: create-directory-content
description: Create or revise SEO/AEO-ready sovereignty, privacy, resilience, and governed-automation content for this European SMB software decision toolbox. Use when asked to draft a new post/page, add a category guide, tool profile narrative, vendor profile, comparison, alternative page, stack guide, methodology note, or agent workflow guide in this repo.
---

# Create Directory Content

## Workflow

1. Identify the content type and target route.
2. Read `docs/content-model.md`, `docs/style-guide.md`, and the relevant template in `assets/templates/`.
3. Reuse existing entity IDs from `src/_data/` instead of inventing display-name references.
4. Confirm the route and `seo.primary_query` are registered in `docs/seo-keyword-map.md`; add or fix the keyword-map row before drafting if needed.
5. Draft answer-first content for European SMB operators choosing software through the sovereignty, privacy, resilience, portability, and governed-automation lens.
6. Include SEO/AEO frontmatter:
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
7. Add `source_ids` for source records that support changeable factual claims, especially vendor jurisdiction, DPA/subprocessor status, hosting/data residency, license/open-source status, self-hosting, pricing, export depth, backup/recovery, security, and AI/agent claims.
8. Put a direct answer near the top of the body. Aim for 40-70 words.
9. Add tables, lists, and question-shaped headings where they make the answer easier to extract.
10. Include sovereignty fit, privacy diligence, resilience/recovery, exportability, jurisdiction, setup burden, cost, lock-in, and agent/automation governance trade-offs where relevant.
11. Run `npm run check` after editing.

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

## Required Frontmatter Fields By Content Type

**tool_profile** — every field is required:
```yaml
status: draft
content_type: tool_profile
tags: [toolContent]
entity_id: tool_<slug>        # match the ID in src/_data/
layout: layouts/article.njk
eyebrow: Tool Profile
title: <Tool Name>
summary: <one sentence: what it is, strongest fit, key trade-off>
best_for: <specific buyer/workflow, one sentence>
avoid_if: <clearest avoid-if signal, one sentence>
permalink: false
seo:
  primary_query: <intent-matching phrase a real buyer types, e.g. "Intercom review for small business">
  secondary_queries: [<3 specific variants, not generic "X review">]
  search_intent: comparison
  target_question: <question the tool profile answers>
  direct_answer: <40-70 words: fit, avoid-if, top agent-readiness trade-off>
  schema_type: SoftwareApplication
  reviewed_by: Simon
  last_updated: <YYYY-MM-DD>
aeo:
  answer_summary: <one concise sentence for answer engines>
  follow_up_questions: [<3 questions>]
```

**alternative** — all existing fields plus `content_type: alternative`, `layout: layouts/article.njk`, `eyebrow: Alternative Guide`.

**guide, category_guide, comparison, alternative, stack** — add `source_ids` when the page makes changeable factual buying claims. Use existing source IDs from `src/_data/sources/`; create a new source record before publishing if no suitable source exists.

## Required Sections By Content Type

### Tool Profile — all six sections are mandatory, in this order

```
## Short Answer          ← 2-4 sentences: fit verdict, strongest use case, top trade-off
## Best For              ← 1-2 paragraphs: who gets the most value and why
## Avoid If              ← 1-2 paragraphs: who should not pick this tool and why
## Agent Fit             ← see Agent Fit requirements below
## GDPR And Data Handling  ← see GDPR requirements below
## Alternatives          ← 3-5 links to related tool profiles and comparison pages
```

Do not submit a tool profile with only prose paragraphs and no H2 sections. A stub is not a draft.

### Alternative Guide — all sections are mandatory

`Short Answer` → comparison table → `First Diagnose The Problem` → per-alternative subsections → `Migration Notes` → `Selection Checklist` → `When To Stay` → `Recommendation` → `Related Pages` → `Related Questions`

### Category Guide, Stack Guide, Comparison, Methodology Note — follow the corresponding template exactly.

## Agent Fit Section Requirements

The `## Agent Fit` section must contain all four elements — **not** a single recycled boilerplate sentence:

1. **Delegatable actions** (name at least two specific actions for this tool, e.g. "create a deal when a form is submitted", "update contact tags from enrichment data")
2. **Approval triggers** (name at least one explicit trigger that must route to a human, specific to this tool, e.g. "any automated reply to a customer", "merging or deleting contact records")
3. **Audit and recovery** (what an operator checks after a bad agent run — specifically for this tool)
4. **Agent readiness verdict** (one sentence: is the tool's API/action surface strong, adequate, or limited for agent use)

Avoid generic phrases like "keep customer-facing steps under human approval" in isolation — these are filler unless grounded in the specific tool's action surface.

## GDPR And Data Handling Section Requirements

Every tool profile must state:

- **Vendor HQ country/jurisdiction** (e.g. US, French, Estonian)
- **EU data region** — available / not available / confirm on plan (not "to confirm" without any signal)
- **DPA** — publicly available, on request, or not found
- **Subprocessor list** — public / not public / confirm
- **One diligence action** — the single most important thing to verify for this specific tool before signing

One sentence is not enough. Do not write "it is a US vendor" and stop there.

## Sovereignty And Resilience Requirements

Every category guide, comparison, alternative, stack guide, and methodology page must make the practical control trade-off visible where relevant:

- Vendor jurisdiction and EU presence are signals, not automatic recommendations.
- Data residency is not the same as vendor jurisdiction; explain the difference when it matters.
- Self-hosting and open source are control options with maintenance, upgrade, backup, and security ownership costs.
- Export, migration, backup, auditability, rollback, and recovery paths are buying criteria.
- Agent and automation advice must name approval boundaries, logs, rollback, and the blast radius of a bad run.
- Avoid absolute claims such as "sovereign", "secure", "GDPR-compliant", or "resilient" unless the exact wording is sourced and caveated.

## Pricing And Operational Transparency

Every tool profile must include a brief pricing signal (in `## Best For` or `## Avoid If`):

- Pricing model: per seat / per operation / per resolution / freemium / flat rate
- Relative cost tier: affordable / mid-range / premium / scales steeply with usage
- At least one specific cost signal: a plan name, a pricing threshold, or a known cost cliff

## Setup Burden And Lock-in

In `## Avoid If` or `## Agent Fit`, mention:

- Setup burden: quick start / needs admin / requires dedicated ownership
- Lock-in signal: export format available (CSV, API), portability of workflow configs, migration difficulty

## Writing Rules

- Start with the answer, not the background.
- Write for a busy operator, not a generic software buyer.
- Prefer specific recommendations over balanced filler.
- Do not certify GDPR compliance, legal suitability, security, sovereignty, or resilience. Describe concrete evidence and diligence needs.
- Use "sovereign enough" for practical recommendations. Do not make sovereignty ideological or absolute.
- Treat privacy posture as evidence-backed diligence: DPA, subprocessors, hosting/data residency, jurisdiction, source date, and review date.
- Do not treat native AI features as agent readiness. Agent readiness depends on data quality, action surfaces, approval boundaries, auditability, and recovery.
- Keep factual claims source-backed or clearly framed as editorial judgment.
- Keep affiliate or commercial language separate from editorial scoring.
- Do not recycle the same sentence across multiple tool profiles. Agent Fit boilerplate ("keep customer-facing steps under approval") must be grounded in tool-specific detail.
- SEO `primary_query` must reflect what a real buyer searches, not just "Tool Name review" or "Tool Name automation". Include context ("for small business", "vs alternative", "pricing 2026").

## Alternative Guide Quality Rules

In addition to the base writing rules:

- Each shortlisted alternative must mention its pricing tier or relative cost (not just a name and one-liner).
- Each shortlisted alternative should briefly note agent readiness where it differs from the source tool.
- Migration Notes must estimate difficulty: "straightforward CSV export" or "complex if custom modules are in use".
- `Selection Checklist` must name at least one question that is specific to the source tool's typical migration challenges.

## Validation

Before finishing:

- **Frontmatter completeness** — confirm `content_type`, `layout`, `eyebrow`, `entity_id` or `source_tool_id` are set correctly for the content type.
- **Keyword ownership** — confirm the route and `seo.primary_query` are registered in `docs/seo-keyword-map.md` and do not conflict with another planned or live page.
- **Source IDs** — confirm `source_ids` are present when the page makes changeable factual buying claims, and every ID exists in `src/_data/sources/`.
- **Section structure** — confirm all required H2 sections are present and non-empty. A tool profile with no H2 sections fails this check.
- **Agent Fit** — confirm it names specific delegatable actions, a specific approval trigger, and a recovery note. Delete any boilerplate that does not reference this tool's actual action surface.
- **GDPR section** — confirm vendor jurisdiction, EU data region signal, and DPA status are stated.
- **Pricing signal** — confirm at least one pricing model or cost tier is mentioned.
- **Direct answer** — confirm the target question is answered directly in the first section (40-70 words, specific to this tool).
- **Sovereignty/resilience lens** — confirm the page covers export, lock-in, recovery, jurisdiction, hosting/data residency, and governance where relevant.
- **Internal links** — confirm links point to existing routes when possible.
- Run `npm run check`.
