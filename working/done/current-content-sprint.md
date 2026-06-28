# Current Content Sprint: Sovereignty Core And Automation

> Deprecated: this file has been merged into `working/content-plan.md` and moved to `working/done/` for history. Do not use it for sprint planning.

## Purpose

This sprint is the first content-production slice after the sovereignty pivot. It assumes the product positioning is committed and the automation data has been source-refreshed.

## Status As Of 2026-06-28

Preparation is complete. Content production is still open.

Completed:

- Keyword ownership for the sprint pages is registered in `docs/seo-keyword-map.md`.
- Automation data has been source-refreshed for n8n, Make, Zapier, and Activepieces.
- Source records, review records, scorecards, sovereignty notes, and the automation use case exist for those four tools.
- `npm run check` passed after the preparation work.

Not implemented yet:

- `/guides/software-sovereignty-score/`
- `/guides/data-residency-vs-vendor-jurisdiction/`
- `/guides/vendor-diligence-checklist-european-smb/`
- `/guides/crm-data-export-migration-checklist/`
- `/categories/automation/`
- `/comparisons/n8n-vs-make/`

## Sprint Order

1. `/guides/software-sovereignty-score/`
   - Primary keyword: `software sovereignty score`
   - Job: define the new scoring lens publicly.
   - Links to: `/methodology/`, sovereignty checklist, CRM hub, automation hub when live.

2. `/guides/data-residency-vs-vendor-jurisdiction/`
   - Primary keyword: `data residency vs jurisdiction`
   - Job: explain a recurring buyer confusion used across privacy and sovereignty pages.
   - Links to: GDPR CRM guide, sovereignty checklist, vendor diligence checklist.

3. `/guides/vendor-diligence-checklist-european-smb/`
   - Primary keyword: `software vendor diligence checklist Europe`
   - Job: give buyers a reusable procurement checklist for privacy, portability, and resilience.
   - Links to: software sovereignty checklist, source-review methodology, data residency explainer.

4. `/guides/crm-data-export-migration-checklist/`
   - Primary keyword: `CRM data export checklist`
   - Job: support the CRM hub with portability and resilience content.
   - Links to: CRM hub, GDPR CRM guide, resilient stack checklist.

5. `/categories/automation/`
   - Primary keyword: `best automation tools for small business`
   - Job: publish the automation category through the sovereignty lens.
   - Data ready: n8n, Make, Zapier, and Activepieces have source records, reviews, scorecards, and sovereignty notes.

6. `/comparisons/n8n-vs-make/`
   - Primary keyword: `n8n vs Make`
   - Job: compare self-hostable control with hosted usability.
   - Links to: automation hub, software sovereignty checklist, managed cloud vs self-hosted guide when created.

## Per-Page Gate

Before any page goes live:

- Register route and primary keyword in `docs/seo-keyword-map.md`.
- Confirm no other live page owns the same primary keyword.
- Add full SEO/AEO frontmatter.
- Render a direct answer near the top.
- Include visible reviewed-by and last-updated metadata.
- Add at least one decision table.
- Include privacy/legal caveats where relevant.
- Make export, lock-in, recovery, and governance explicit.
- Link to at least one hub and two sibling/supporting pages.
- Run `npm run check`.

## Automation Data Prepared

Source records, reviews, scorecards, and sovereignty notes now exist for:

- n8n
- Make
- Zapier
- Activepieces

Next data gap before broad automation publication:

- Decide whether Power Automate and Relay.app are needed for the first automation hub, or whether the hub can launch as a focused four-tool shortlist with a note that Microsoft-heavy and AI-native workflow options will be reviewed next.
