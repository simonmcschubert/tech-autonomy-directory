# Implementation Plan

## Purpose

This plan defines the first build slice and the implementation order. Product, content, data, design, and stack principles live in their own documents; this file is the single place for MVP scope and build sequencing.

## MVP Scope

Build the smallest useful version of the agent-ready decision system around one focused editorial cluster.

Recommended first cluster:

- Category: CRM
- Tools: 8-12 CRM or CRM-adjacent tools
- Vendors: one vendor record per tool
- Category guide: `/categories/crm/`
- Tool profiles: one page per included tool
- Comparisons: 2-3 high-intent comparisons
- Alternatives: 2 high-intent alternative pages
- Stack guide: 1 service-business stack
- Agent workflow guide: 1 agent-assisted CRM workflow for a small service business
- Methodology page: scoring, source, review, and disclosure policy
- Agent-readiness methodology page: operability, governance, actionability, and recovery
- Homepage: compact decision hub that points readers into the first cluster

Do not include reports, German pages, paid database access, vendor submissions, accounts, or full-site search in the MVP.

## Decisions To Freeze Before Scaffolding

- Structured data format: YAML
- Template language: Nunjucks unless there is a strong reason to prefer Liquid
- Source of truth: structured data first, Markdown only for page-specific narrative
- IDs: stable snake-case IDs independent of slugs
- Pages: generated from data plus thin content files where editorial narrative is needed
- Agent-readiness data lives in the same YAML model as the rest of the directory, not in a separate AI content silo
- JavaScript: optional enhancement only; core pages must work without it

## Implementation Order

1. Scaffold the 11ty project, build scripts, base layout, and asset pipeline.
2. Add data folders and schema validation for the core MVP entities.
3. Create seed data for the CRM cluster, including agent-operability fields and agent-readiness score dimensions.
4. Build shared templates and components for layout, breadcrumbs, score badges, recommendation callouts, source lists, and comparison tables.
5. Generate tool profile pages from data.
6. Generate the CRM category guide from data and content.
7. Add comparison, alternative, stack, agent workflow, methodology, and homepage templates.
8. Add sitemap, canonical URLs, basic schema markup, and robots configuration.
9. Add lightweight QA commands for build, validation, link checks, and CSS/JS budget checks.
10. Deploy to Cloudflare Workers Static Assets after the static build is reproducible locally.

## Starting File Structure

```text
src/
  _data/
    vendors/
    tools/
    categories/
    capabilities/
    use-cases/
    segments/
    scorecards/
    sources/
    reviews/
    stacks/
    comparisons/
    disclosures/
  content/
    categories/
    comparisons/
    alternatives/
    stacks/
    agent-workflows/
    methodology/
  tools/
  categories/
  comparisons/
  alternatives/
  stacks/
  agent-workflows/
  methodology/
  _includes/
    layouts/
    components/
  assets/
    css/
    js/
```

## Validation Requirements

The first implementation should include a data validation command before publishing any generated pages.

Validate at minimum:

- Required fields exist for each entity.
- Referenced IDs exist.
- Slugs are unique within their route type.
- Score values are integers from 1 to 5.
- Score reasons are present.
- Agent-readiness scores include reasons for operability, governance, actionability, and recovery where published.
- Agent-operability fields use stable option values and avoid unsupported claims.
- Review records include `reviewed_at`, `review_status`, and source references.
- Public recommendation pages have source links and visible review metadata.
- Disclosure records are separate from scorecards.

## MVP Content Rules

- Publish fewer pages with stronger judgment rather than broad thin coverage.
- Every public recommendation must include best-for, avoid-if, trade-offs, sources, and review date.
- Every agent-assisted recommendation must include delegation boundaries, approval points, and recovery caveats.
- Every factual claim that can change should point to a source record.
- Every score must include a short reason.
- Affiliate or commercial status must not be available to ranking or scoring templates except as a disclosure.

## Future Upgrade Path

Only add complexity after the MVP proves demand or maintenance pressure.

Potential later additions:

- German pages under `/de/`
- Pagefind for static search
- SQLite or Postgres for larger structured data
- Admin UI for research workflows
- Agent workflow library across CRM, automation, knowledge, and support
- Paid reports
- Paid database access
- Saved lists
- Vendor accounts
- API access
