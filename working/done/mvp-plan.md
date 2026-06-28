# MVP Implementation Plan: Sovereignty Pivot

> Completed implementation plan: the product, data, template, validation, and initial content pivot work has been implemented. Remaining page-creation work has been moved to `working/content-plan.md`; remaining SEO/AEO implementation work stays in `working/seo-aeo-implementation.md`.

## Purpose

This plan defines the first build slice after the pivot from a general EU SMB stack guide to a digital sovereignty, privacy, and resilience decision toolbox for European SMBs.

The MVP should answer one practical question:

> Which software stack gives a small European organization enough control, privacy posture, and operational resilience without creating unmanageable complexity?

## Status As Of 2026-06-28

Implemented:

- Product/docs/site positioning now leads with software sovereignty, privacy posture, resilience, and governed automation.
- Homepage, navigation labels, index pages, OG image, methodology, and core templates have been updated.
- CRM category guide, GDPR CRM guide, Brevo vs HubSpot, Pipedrive vs Zoho, HubSpot alternatives, and Pipedrive alternatives are live with the sovereignty lens.
- The three initial sovereignty guides are live:
  - `/guides/digital-sovereignty-software-stack-smb/`
  - `/guides/software-sovereignty-checklist-smb/`
  - `/guides/resilient-software-stack-smb/`
- Sovereignty signal rendering, direct answers, review metadata, claim-discipline validation, and automation source/scorecard prep are in place.

Still open before calling the MVP fully complete:

- Publish the automation bridge page, preferably `/comparisons/n8n-vs-make/`.
- Publish the automation category hub or a narrower automation guide based on the refreshed automation data.
- Add a public sovereignty scoring explainer at `/guides/software-sovereignty-score/`.
- Decide whether knowledge base content is required for MVP or should move to the next cluster.

## MVP Scope

Build the smallest useful version around one sovereignty-first operating stack cluster, not a broad software directory.

Recommended first cluster:

- Core category: CRM as the first system-of-record decision.
- Supporting categories: automation and knowledge base, only where they affect CRM data control, privacy, recovery, and agent-safe operations.
- Tools: keep the current CRM set, then prioritize sovereignty-relevant automation and knowledge tools already seeded in data.
- Guide: `/guides/digital-sovereignty-software-stack-smb/`.
- Category guide: update `/categories/crm/` to lead with GDPR, data control, exportability, vendor jurisdiction, and resilience.
- Tool profiles: keep tool pages, but reframe verdicts around sovereignty fit, privacy diligence, lock-in, recovery, and agent governance.
- Comparisons: prioritize decisions where the sovereignty trade-off is clear, such as Pipedrive vs Zoho CRM, Brevo CRM vs HubSpot CRM, n8n vs Make, and Notion vs Slite.
- Alternatives: prioritize replacement-intent pages where the buyer is leaving due to privacy, cost, lock-in, or governance.
- Stack guide: one practical "sovereign-enough" SMB operating stack with CRM, automation, knowledge, email/docs, backup/export, and approval boundaries.
- Methodology: public scoring notes for sovereignty fit, GDPR/data handling, resilience, lock-in, and agent governance.
- Homepage: position the product as a sovereignty-aware software stack decision toolbox for European SMBs.

Do not include reports, vendor submissions, accounts, paid database access, German pages, or broad HR/accounting expansion in the MVP.

## Positioning Changes To Freeze

- Product name in docs and site copy should move away from "Workspace Tooling Directory" toward "European SMB Software Sovereignty Toolbox" or a similar working name.
- "Agent-ready" remains a differentiator, but it becomes part of the control and governance story, not the headline category.
- Sovereignty means practical control, not ideology: jurisdiction, hosting options, portability, self-hosting where realistic, transparent subprocessors, admin controls, exports, recovery, and vendor concentration risk.
- Privacy means evidence-backed diligence, not claims of compliance.
- Resilience means backup/export paths, operational continuity, low blast radius, recoverability after bad automation or agent actions, and avoidable dependency risk.

## Implementation Order

1. Add the sovereignty pivot plan and update working tasks.
2. Update `docs/product.md`, `docs/strategy.md`, `docs/style-guide.md`, and `docs/content-model.md` to make sovereignty, privacy, and resilience first-class product concepts.
3. Extend structured data with sovereignty evidence fields where current data is too implicit: data residency, vendor jurisdiction, self-hosting, export depth, DPA/subprocessor status, recovery path, backup/export signal, and lock-in notes.
4. Extend validation so published pages cannot make sovereignty/privacy claims without source records or explicit "confirm during diligence" language.
5. Update homepage, navigation labels, and core template copy to reflect the new positioning.
6. Rework the CRM category guide as the first sovereignty pillar, not just a "best CRM" page.
7. Rework the existing GDPR CRM guide into a broader practical diligence guide, with a clear disclaimer that it is not legal advice.
8. Publish or revise the first comparisons and alternatives that carry the new lens.
9. Add the first sovereignty stack guide and link it from homepage, CRM, automation, and knowledge pages.
10. Run `npm run check`, then manually review the homepage and first pillar pages for claim discipline and internal-link flow.

## First Publishable Slice

The first shippable slice should include:

- Homepage copy updated for the pivot.
- Product, strategy, content model, and style guide updated.
- CRM category guide reframed as a sovereignty-aware CRM shortlist.
- GDPR CRM guide reviewed and linked as supporting diligence content.
- One stack guide: "Digital Sovereignty Software Stack For European SMBs".
- Two high-signal comparisons:
  - Brevo CRM vs HubSpot CRM.
  - Pipedrive vs Zoho CRM.
- One automation bridge page:
  - n8n vs Make, or a shorter "Automation layer for sovereign-enough SMB stacks" guide if the comparison is not ready.
- Updated methodology pages or new methodology notes for sovereignty fit and resilience.

## Data Requirements

Before publishing pages that use the new positioning, the data layer should capture enough evidence to support visible claims:

- Vendor headquarters country and jurisdiction.
- EU presence and public privacy/DPA/subprocessor URLs.
- EU hosting or data residency options, with source and plan caveat where needed.
- Self-hosting or open-source status.
- Export formats and API availability.
- Lock-in risk reason.
- Backup/recovery signal.
- Admin control and audit-log signal where relevant.
- Agent governance and recovery boundaries.

Unknown is acceptable. Unsourced confidence is not.

## MVP Content Rules

- Lead with a decision, not background.
- Prefer "sovereign enough for this use case" over absolutist sovereignty language.
- Do not imply GDPR compliance certification.
- Separate vendor facts, sourced evidence, and editorial judgment.
- Name the practical trade-off: convenience vs control, self-hosting vs maintenance, US maturity vs EU reassurance, suite breadth vs lock-in, automation power vs recovery burden.
- Every recommendation must include best-for, avoid-if, data handling notes, lock-in notes, resilience/recovery notes, sources, and review date.
- Every agent-assisted recommendation must include delegation boundaries, approval points, and recovery caveats.

## Future Upgrade Path

Only expand after the first sovereignty cluster has search impressions, internal clicks, or clear reader demand.

Potential later additions:

- German DSGVO-focused pages under `/de/`.
- Sovereignty score filters in the tools directory.
- Static search.
- Annual sovereignty stack report.
- Exportable datasets.
- Vendor questionnaire workflow.
- Paid report or paid data access once the dataset has proven value.
