# New Content Plan: Sovereignty, Privacy, And Resilience

> Deprecated: this file has been merged into `working/content-plan.md` and moved to `working/done/` for history. Do not use it for new content planning.

## Purpose

This plan defines the next content to add after the sovereignty pivot. It is separate from the implementation plan and the old backlog: this file is the forward editorial roadmap for pages that should be created next, with SEO keywords, target routes, strategic fit, and publishing gates.

The strategy is to capture existing software-search demand first, then differentiate with the practical European SMB sovereignty lens: vendor jurisdiction, data residency, DPA/subprocessor evidence, exportability, recovery, lock-in, and governed automation.

Keyword rows are hypotheses until validated in Search Console, keyword tooling, or SERP review. Do not treat this as a volume report.

## Status As Of 2026-06-28

Implemented foundations:

- The three P0 sovereignty guides are live: digital sovereignty stack, software sovereignty checklist, and resilient SMB software stack checklist.
- The CRM hub, GDPR CRM guide, Brevo vs HubSpot, Pipedrive vs Zoho, HubSpot alternatives, and Pipedrive alternatives are live with the sovereignty lens.
- Automation source records, review records, scorecards, sovereignty notes, and use-case data exist for n8n, Make, Zapier, and Activepieces.
- Keyword ownership for the next sprint pages is registered in `docs/seo-keyword-map.md`.

Next content to create:

- `/guides/software-sovereignty-score/`
- `/guides/data-residency-vs-vendor-jurisdiction/`
- `/guides/vendor-diligence-checklist-european-smb/`
- `/guides/crm-data-export-migration-checklist/`
- `/categories/automation/`
- `/comparisons/n8n-vs-make/`

## Strategic Content Pillars

| Pillar | Job | Why It Fits The Strategy |
|---|---|---|
| Sovereign-enough stack | Explain practical control without ideology | Makes the product more than a directory and defines the editorial POV. |
| Privacy diligence | Turn GDPR concern into concrete buyer checks | Captures high-trust search intent without making legal claims. |
| Resilience and portability | Make export, backup, recovery, and migration visible | Differentiates from generic review sites and EU-alternative lists. |
| Automation governance | Connect sovereignty to workflow reality | Agents and automations are risky unless approval, audit, and rollback exist. |
| Category decisions | Reframe existing software categories through sovereignty | Keeps SEO demand grounded in real buying queries. |
| Alternatives and comparisons | Capture high-intent switching searches | Lets the site explain lock-in, jurisdiction, and operating trade-offs at decision time. |

## SEO/AEO Rules For New Pages

- Every page must own one `seo.primary_query` and be registered in `docs/seo-keyword-map.md` before publishing.
- Start with a 40-70 word direct answer.
- Avoid legal certification language. If a page uses "GDPR-compliant", it must include a visible caveat.
- Include a table when it helps answer engines extract the recommendation.
- Link to the relevant hub, checklist, methodology, and at least two sibling pages.
- Use "sovereign enough" for practical recommendations; avoid absolute claims.
- Pages with automation or agents must name approval boundaries and recovery paths.

## P0: Build The Sovereignty Core

These pages should be added or improved first because they define the product category and support every later comparison.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit | Internal Links |
|---|---|---|---|---|---|---|---|
| P0 | Guide | Digital Sovereignty Software Stack For European SMBs | `/guides/digital-sovereignty-software-stack-smb/` | digital sovereignty software stack SMB | how_to | Existing pillar. Keep improving as the central explanation of "sovereign enough". | CRM hub, sovereignty checklist, resilience checklist, GDPR CRM guide |
| P0 | Checklist | Software Sovereignty Checklist For European SMBs | `/guides/software-sovereignty-checklist-smb/` | software sovereignty checklist SMB | checklist | Existing reusable diligence page. Use as the standard link from tool profiles and comparisons. | Stack pillar, resilience checklist, methodology |
| P0 | Checklist | Resilient SMB Software Stack Checklist | `/guides/resilient-software-stack-smb/` | resilient software stack SMB | checklist | Existing resilience page. Expand with backup/export examples as data matures. | Stack pillar, sovereignty checklist, CRM hub |
| P0 | Methodology | How We Score Software Sovereignty Fit | `/guides/software-sovereignty-score/` | software sovereignty score | methodology | Gives answer engines a stable definition for the new evaluation lens. | Methodology index, sovereignty checklist, tool profiles |
| P0 | Methodology | Data Residency vs Vendor Jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | data residency vs jurisdiction | definition | Clarifies a recurring buyer confusion and supports every privacy paragraph. | GDPR CRM guide, sovereignty checklist |
| P0 | Guide | Vendor Diligence Checklist For European SMB Software | `/guides/vendor-diligence-checklist-european-smb/` | software vendor diligence checklist Europe | checklist | Turns trust positioning into practical procurement steps. | Sovereignty checklist, source-review methodology |

## P0: Reframe The CRM Cluster

CRM remains the first category because it holds customer data and has strong existing assets.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit | Status |
|---|---|---|---|---|---|---|---|
| P0 | Category | Best CRM Software For Privacy-Conscious European SMBs | `/categories/crm/` | best CRM software for small business | best_tools | Existing hub. Keep broad keyword ownership but make privacy/control the differentiator. | Live, revise as source data improves |
| P0 | Guide | GDPR CRM Buyer Diligence Guide | `/guides/gdpr-compliant-crm/` | GDPR compliant CRM | best_tools | Existing guide. Owns compliance-intent query while avoiding certification. | Live |
| P0 | Comparison | Brevo CRM vs HubSpot CRM | `/comparisons/brevo-crm-vs-hubspot-crm/` | Brevo CRM vs HubSpot | comparison | EU-oriented communication layer versus broad US-led suite dependency. | Live |
| P0 | Comparison | Pipedrive vs Zoho CRM | `/comparisons/pipedrive-vs-zoho-crm/` | Pipedrive vs Zoho CRM | comparison | Focused governable CRM versus configurable value suite. | Live |
| P0 | Alternative | HubSpot Alternatives For European SMBs | `/alternatives/hubspot-alternative/` | HubSpot alternative | alternative | High-intent switching query; frame around cost, lock-in, privacy review burden. | Live, needs source refresh |
| P0 | Alternative | Pipedrive Alternatives For European SMBs | `/alternatives/pipedrive-alternative/` | Pipedrive alternative | alternative | Keeps Pipedrive as default but explains when control/workflow needs change. | Live, needs source refresh |
| P0 | Guide | CRM Data Export And Migration Checklist | `/guides/crm-data-export-migration-checklist/` | CRM data export checklist | checklist | Adds resilience and portability support to the CRM hub. | Planned |
| P0 | Guide | CRM Data Minimisation Checklist | `/guides/crm-data-minimisation-checklist/` | CRM data minimisation checklist | checklist | Practical GDPR/privacy content that generic CRM guides rarely cover. | Planned |

## P1: Automation Governance And Control

Automation is the next strongest cluster because it moves data between tools and can amplify mistakes.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit | Data Needed |
|---|---|---|---|---|---|---|---|
| P1 | Category | Best Automation Tools For Privacy-Conscious European SMBs | `/categories/automation/` | best automation tools for small business | best_tools | Category demand plus sovereignty angle: hosted convenience versus self-hosted control. | Scorecards and source reviews for automation tools |
| P1 | Comparison | n8n vs Make For European SMBs | `/comparisons/n8n-vs-make/` | n8n vs Make | comparison | Core control trade-off: self-hostable/open workflow control versus managed hosted usability. | n8n and Make source refresh |
| P1 | Comparison | n8n vs Zapier | `/comparisons/n8n-vs-zapier/` | n8n vs Zapier | comparison | Direct sovereignty trade-off: self-hosting/control versus largest hosted ecosystem. | Zapier source refresh |
| P1 | Alternative | Zapier Alternatives For Privacy-Conscious Teams | `/alternatives/zapier-alternative/` | Zapier alternative | alternative | High-intent query; differentiate with data flow, self-hosting, approval, and audit. | Automation category hub |
| P1 | Tool Profile | n8n | `/tools/n8n/` | n8n review | comparison | Priority tool profile because self-hosting is central to the pivot. | Verify license, hosting, cloud/self-host differences |
| P1 | Tool Profile | Activepieces | `/tools/activepieces/` | Activepieces review | comparison | Open-source/self-hostable automation option. | Verify license and enterprise/community boundary |
| P1 | Guide | Automation Governance Checklist For European SMBs | `/guides/automation-governance-checklist/` | automation governance checklist | checklist | Defines approvals, logs, rollback, and data-flow review. | None |
| P1 | Agent Workflow | Agent-Assisted Lead Enrichment With Human Approval | `/agent-workflows/lead-enrichment-automation-crm/` | lead enrichment automation CRM | how_to | Shows the product's "agents under governance" angle in a concrete workflow. | Workflow route/data alignment |

## P1: Knowledge And Retrieval Resilience

Knowledge tools become sovereignty-relevant when they are the source for employees, support, and agents.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit | Data Needed |
|---|---|---|---|---|---|---|---|
| P1 | Category | Best Knowledge Base Software For Privacy-Conscious European Teams | `/categories/knowledge-base/` | best knowledge base software | best_tools | Existing search demand, differentiated by export, source review, permissions, and agent retrieval. | Scorecards and source reviews |
| P1 | Alternative | Notion Alternatives For European SMBs | `/alternatives/notion-alternative/` | Notion alternative | alternative | High-intent lock-in query. Strong fit for export, permissions, and knowledge ownership. | Notion/alternatives source refresh |
| P1 | Comparison | Notion vs Slite | `/comparisons/notion-vs-slite/` | Notion vs Slite | comparison | Broad workspace lock-in versus focused team knowledge, with European relevance. | Slite source refresh |
| P1 | Comparison | Slite vs Nuclino | `/comparisons/slite-vs-nuclino/` | Slite vs Nuclino | comparison | Lightweight European knowledge comparison. | Nuclino and Slite source refresh |
| P1 | Guide | Agent-Readable Knowledge Base Structure | `/guides/agent-readable-knowledge-base/` | agent readable knowledge base | how_to | Turns AI angle into source governance, citation, and stale-content control. | None |
| P1 | Guide | Knowledge Base Export And Backup Checklist | `/guides/knowledge-base-export-backup-checklist/` | knowledge base export checklist | checklist | Resilience layer for docs and internal context. | None |

## P2: Workspace, Identity, And Core Files

Workspace suites matter because they control email, identity, documents, sharing, and admin policy.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit | Data Needed |
|---|---|---|---|---|---|---|---|
| P2 | Category | Best Workspace Suites For European SMBs | `/categories/workspace-suites/` | best workspace suite for small business | best_tools | Foundational stack category. Reframe around identity, admin controls, export, and ecosystem concentration. | Workspace scorecards |
| P2 | Comparison | Google Workspace vs Microsoft 365 For European SMBs | `/comparisons/google-workspace-vs-microsoft-365/` | Google Workspace vs Microsoft 365 | comparison | High-intent core-stack decision. Strong fit for admin controls and lock-in. | Source refresh |
| P2 | Guide | Workspace Admin Controls Checklist For Small Teams | `/guides/workspace-admin-controls-checklist/` | workspace admin controls checklist | checklist | Practical resilience/security adjacent page for founders and IT generalists. | None |
| P2 | Guide | Email And Document Export Checklist | `/guides/email-document-export-checklist/` | email document export checklist | checklist | Makes portability concrete in the stack foundation. | None |

## P2: Open Source And Self-Hosting Without Ideology

These pages should be careful: the point is maintenance capacity, not open-source purity.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Strategic Fit |
|---|---|---|---|---|---|---|
| P2 | Guide | When Should A European SMB Self-Host Software? | `/guides/when-should-smb-self-host-software/` | self hosted software for small business | how_to | Explains the trade-off between control and maintenance responsibility. |
| P2 | Guide | Open Source Business Software Checklist | `/guides/open-source-business-software-checklist/` | open source business software checklist | checklist | Converts open-source interest into procurement-quality diligence. |
| P2 | Guide | Managed Cloud vs Self-Hosted Software | `/guides/managed-cloud-vs-self-hosted-software/` | managed cloud vs self hosted | comparison | Supports automation, knowledge, and CRM tool profiles. |

## P3: German/DACH Expansion

Do not start with translations. Add German pages only when DACH-specific search intent or English-page performance justifies them.

| Priority | Page Type | Working Title | Route | Primary Keyword | Search Intent | Gate |
|---|---|---|---|---|---|---|
| P3 | German Guide | DSGVO CRM Fuer Kleine Unternehmen | `/de/ratgeber/dsgvo-crm-kleine-unternehmen/` | DSGVO CRM | best_tools | Create only after English GDPR CRM guide shows impressions or keyword research confirms demand. |
| P3 | German Guide | Digitale Souveraenitaet Software Stack Fuer KMU | `/de/ratgeber/digitale-souveraenitaet-software-stack-kmu/` | digitale Souveraenitaet Software KMU | how_to | Create only if DACH query demand is visible. |
| P3 | German Alternative | HubSpot Alternative Fuer Europaeische KMU | `/de/alternativen/hubspot-alternative/` | HubSpot Alternative | alternative | Create only if the English alternative page proves useful. |

## Pages To Avoid For Now

Avoid these until the sovereignty clusters are working:

- Generic "best AI tools for business" pages.
- Generic project-management category pages without a sovereignty angle.
- Generic support-software pages unless AI reply governance and data handling are central.
- HR and accounting pages until there is capacity for much higher source review and legal sensitivity.
- Thin "European alternative to X" pages where the answer is just geography.

## First Production Sprint

1. Register any new route in `docs/seo-keyword-map.md`.
2. Create `/guides/software-sovereignty-score/`.
3. Create `/guides/data-residency-vs-vendor-jurisdiction/`.
4. Create `/guides/vendor-diligence-checklist-european-smb/`.
5. Create `/guides/crm-data-export-migration-checklist/`.
6. Confirm the existing n8n, Make, Zapier, and Activepieces source refresh is still current.
7. Publish the automation category hub.
8. Publish `n8n vs Make`.
9. Add internal links from CRM, stack, and checklist pages to the new methodology/diligence pages.
10. Run `npm run check`.

## Publishing Gates

Each page must pass these gates before going live:

- Primary keyword is unique in `docs/seo-keyword-map.md`.
- Frontmatter includes the full SEO/AEO contract.
- Direct answer is visible near the top.
- Legal/privacy language has caveats and does not certify compliance.
- Factual claims have source records or clear "confirm during diligence" wording.
- Page links to at least one hub and two relevant sibling pages.
- Page includes export, lock-in, recovery, and governance notes where material.
- `npm run check` passes.

## External Trend Notes

- EU policy and procurement language continues to emphasize data access, switching, cloud sovereignty, and resilience. This supports pages around data residency, portability, and vendor diligence.
- Automation content should separate deterministic workflow tools from autonomous agents. The sovereignty issue is not just where a tool is hosted, but what data it can move, change, send, or delete.
- Self-hosting should be framed as a control option with maintenance burden, not as a default recommendation.
