# Sovereignty Content Backlog

> Deprecated: this file has been merged into `working/content-plan.md` and moved to `working/done/` for history. Do not use it for new content planning.

## Purpose

This file replaces the old broad "next 100 pieces" backlog. The pivot is now digital sovereignty, privacy, and resilience for European SMB software stacks.

The backlog should build topical authority around practical control:

- Can the team understand where data goes?
- Can it export, back up, migrate, and recover?
- Can it govern automation and agents without hidden blast radius?
- Is the privacy posture source-backed enough for a European SMB buyer to shortlist the tool?
- Is the tool worth the sovereignty trade-off compared with a more local, open, or self-hostable option?

The number of pages is deliberately smaller. Fewer strong pages with sourced judgment are better than 100 thin entries.

## Reality Check: Existing Assets

As of 2026-06-28, the repo already has useful foundations:

- CRM category and CRM tool profiles.
- CRM comparisons and alternatives.
- A GDPR CRM guide.
- The three initial sovereignty guides: digital sovereignty stack, software sovereignty checklist, and resilient software stack checklist.
- Source records, review records, scorecards, and sovereignty notes for n8n, Make, Zapier, and Activepieces.
- Automation, knowledge, project, support, workspace, and AI productivity tool records.
- Methodology pages for GDPR conformity, lock-in risk, source review, costs, complexity, ease of use, modern UI, European context, and AI readiness.
- Agent workflow data for CRM lead triage, data cleanup, lead enrichment, and follow-up drafting.

The initial pivot positioning has been implemented. The next content job is to deepen the sovereignty, privacy, and resilience lens beyond CRM, starting with methodology/checklist pages and the automation cluster.

## Status As Of 2026-06-28

Completed P0 work:

- CRM category guide reframed and live.
- GDPR CRM guide reframed and live.
- Brevo CRM vs HubSpot CRM published with sovereignty/privacy trade-off.
- Pipedrive vs Zoho CRM published with governance/recovery trade-off.
- HubSpot and Pipedrive alternatives revised around lock-in, privacy posture, and control trade-offs.
- Digital sovereignty stack, software sovereignty checklist, and resilient stack checklist created and live.
- Product/docs/site positioning moved to software sovereignty.
- `npm run check` passes.

Open P0/P1 work:

- Public sovereignty scoring explainer.
- Data residency vs vendor jurisdiction explainer.
- Vendor diligence checklist.
- CRM data export and migration checklist.
- Automation category guide.
- n8n vs Make comparison.

## Editorial Rules For The Pivot

- Start with the practical answer.
- Use "sovereign enough" framing where appropriate; avoid absolutist claims.
- Do not certify GDPR compliance.
- Prefer sourced evidence over trust language.
- Treat open source, self-hosting, EU headquarters, and EU hosting as signals, not automatic wins.
- Name the operational cost of control: maintenance, admin skill, backup responsibility, upgrade burden, and security ownership.
- Treat resilience as a buying criterion: export depth, backup options, auditability, recovery, vendor concentration, and workflow portability.
- Keep agent readiness, but frame it as governance: safe actions, approvals, logs, rollback, and narrow blast radius.

## Priority Clusters

### P0: Reposition Existing CRM Cluster

The fastest path is to revise the CRM cluster because it already has data, pages, and search-intent coverage.

| Priority | State | Page | Route | Action |
|---|---|---|---|---|
| P0 | Live | CRM category guide | `/categories/crm/` | Reframed as the first sovereignty-aware CRM hub. |
| P0 | Live | GDPR-compliant CRM guide | `/guides/gdpr-compliant-crm/` | Expanded into practical buyer diligence with legal caveat. |
| P0 | Live | Brevo CRM vs HubSpot CRM | `/comparisons/brevo-crm-vs-hubspot-crm/` | Published with EU-oriented communication layer vs broad US-led suite dependency. |
| P0 | Live | Pipedrive vs Zoho CRM | `/comparisons/pipedrive-vs-zoho-crm/` | Published with focused governable CRM vs configurable value suite. |
| P0 | Live | HubSpot alternatives | `/alternatives/hubspot-alternative/` | Reworked around cost, lock-in, privacy posture, and simpler governance. |
| P0 | Live | Pipedrive alternatives | `/alternatives/pipedrive-alternative/` | Reworked around changed operating needs and control trade-offs. |

### P0: Create The Sovereignty Pillar

| Priority | State | Page | Route | Action |
|---|---|---|---|---|
| P0 | Live | Digital Sovereignty Software Stack For European SMBs | `/guides/digital-sovereignty-software-stack-smb/` | Primary pillar is live; refine as more cluster data is published. |
| P0 | Live | Software Sovereignty Checklist For European SMBs | `/guides/software-sovereignty-checklist-smb/` | Reusable diligence checklist is live. |
| P0 | Live | Resilient SMB Software Stack Checklist | `/guides/resilient-software-stack-smb/` | Resilience checklist is live. |
| P0 | Live | Methodology index | `/methodology/` | Main methodology page now covers sovereignty fit, privacy posture, resilience, lock-in, and agent governance. |
| P0 | Planned | Software sovereignty score explainer | `/guides/software-sovereignty-score/` | Create a public scoring explainer before expanding into more categories. |

### P1: Automation And Agent Governance

Automation is the first bridge from privacy theory to operational risk.

| Priority | State | Page | Route | Action |
|---|---|---|---|---|
| P1 | Existing draft/data | Automation category guide | `/categories/automation/` | Publish only after adding source-backed sovereignty fields for Make, n8n, Zapier, Power Automate, Relay.app, and Activepieces. |
| P1 | Existing draft | n8n profile | `/tools/n8n/` | Prioritize because self-hosting/control is central to the pivot. |
| P1 | Existing draft | Activepieces profile | `/tools/activepieces/` | Prioritize open-source/self-hostable automation angle, with license and maintenance caveats. |
| P1 | Existing draft | Make profile | `/tools/make/` | Use as pragmatic EU-cloud benchmark, not a sovereignty-perfect option. |
| P1 | Planned | n8n vs Make | `/comparisons/n8n-vs-make/` | Compare control/maintenance vs hosted usability. |
| P1 | Planned | Zapier alternatives | `/alternatives/zapier-alternative/` | Reframe around cost, US-cloud reliance, governance, and self-hostable alternatives. |
| P1 | Existing workflow | CRM lead enrichment with human approval | `/agent-workflows/lead-enrichment-automation-crm/` | Make approval, audit, and recovery boundaries the center of the page. |

### P1: Knowledge, Documentation, And Retrieval Resilience

Agents and operators both need reliable internal knowledge. This cluster should focus on ownership, export, source review, permissions, and stale-content recovery.

| Priority | State | Page | Route | Action |
|---|---|---|---|---|
| P1 | Existing draft/data | Knowledge base category guide | `/categories/knowledge-base/` | Publish as "best knowledge base software for privacy-conscious European teams". |
| P1 | Existing draft | Slite profile | `/tools/slite/` | Prioritize European-friendly focused knowledge base angle. |
| P1 | Existing draft | Nuclino profile | `/tools/nuclino/` | Prioritize lightweight European option and export limits. |
| P1 | Existing draft | Confluence profile | `/tools/confluence/` | Useful for data residency/self-hosting history and admin burden trade-offs. |
| P1 | Planned | Notion alternatives | `/alternatives/notion-alternative/` | Reframe around workspace lock-in, export, permissions, and knowledge ownership. |
| P1 | Planned | Agent-readable knowledge base structure | `/guides/agent-readable-knowledge-base/` | Keep, but make it about cited retrieval and source governance rather than AI novelty. |

### P2: Workspace Suites And Identity Foundation

Email, docs, identity, and access controls are foundational to sovereignty and resilience. Move this cluster earlier than generic project/support expansion.

| Priority | State | Page | Route | Action |
|---|---|---|---|---|
| P2 | Existing draft/data | Workspace suites category guide | `/categories/workspace-suites/` | Publish before project-management expansion if the sovereignty pillar needs identity/docs decisions. |
| P2 | Existing draft | Microsoft 365 profile | `/tools/microsoft-365/` | Cover admin controls, data residency signals, tenant governance, and lock-in. |
| P2 | Existing draft | Google Workspace profile | `/tools/google-workspace/` | Cover ease, ecosystem reliance, export, admin controls, and jurisdiction trade-offs. |
| P2 | Planned | Google Workspace vs Microsoft 365 For European SMBs | `/comparisons/google-workspace-vs-microsoft-365/` | Compare governance, admin burden, portability, and ecosystem concentration. |

### P3: Later Expansion

Defer these until the first sovereignty clusters prove demand:

- Project management category.
- Customer support category.
- AI productivity category beyond the policy/governance pages.
- HR software.
- Accounting software.
- German pages.
- Reports and paid assets.

These are not deleted forever. They are no longer default next steps.

## Pages To Drop Or Merge From The Old Backlog

Drop or merge these as standalone priorities:

- Generic "best project management tools small business" until there is a sovereignty-specific route into the topic.
- Generic "best customer support software small business" until support data handling and AI reply governance become a focused cluster.
- Broad "best AI productivity tools business" because it risks pulling the product back into AI-tool directory territory.
- Generic CRM buying guides that do not add sovereignty, privacy, resilience, migration, or governance insight.
- Any methodology explainer that duplicates existing methodology without becoming public, useful, and linkable.
- German translations that only mirror English pages without DACH-specific intent.

## First Sprint

1. Update product/docs/strategy language around sovereignty, privacy, and resilience.
2. Add or update data fields needed for source-backed sovereignty claims.
3. Rework homepage copy and navigation labels.
4. Revise `/categories/crm/` as the first sovereignty-aware category pillar.
5. Revise `/guides/gdpr-compliant-crm/`.
6. Create `/guides/digital-sovereignty-software-stack-smb/`.
7. Revise two CRM comparisons and one alternative page.
8. Update internal links so the new pillar, CRM guide, GDPR guide, and methodology pages reinforce each other.
9. Run `npm run check`.

## QA Checklist

- The page answers the buyer question in the first screen.
- The sovereignty claim is sourced, caveated, or removed.
- The recommendation names best-for, avoid-if, and the main compromise.
- The page covers privacy posture, jurisdiction, hosting/data residency, export/backup, lock-in, and recovery where relevant.
- The page distinguishes factual evidence from editorial judgment.
- Agent or automation advice includes approval boundaries and recovery paths.
- Internal links point to the sovereignty pillar, relevant category, methodology, and sibling pages.
- SEO/AEO fields match the visible recommendation.
- Schema matches visible content.
- `npm run check` passes.
