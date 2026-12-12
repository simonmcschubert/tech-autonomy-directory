---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_automatisch
layout: layouts/article.njk
eyebrow: Tool Profile
title: Automatisch
summary: An open-source, German-built Zapier-style automation tool for teams that want familiar SaaS automation patterns with self-hosting control.
best_for: SMBs that want self-hostable app-to-app automation without starting from code-first orchestration.
avoid_if: Teams that need the largest connector catalogue, mature enterprise controls, or low-maintenance hosted operations.
permalink: false
source_ids:
  - source_automatisch_overview_2026_06
seo:
  primary_query: Automatisch review
  secondary_queries:
    - Automatisch open source Zapier alternative
    - Automatisch self-hosted automation
    - Automatisch for small business
  search_intent: comparison
  target_question: Is Automatisch a good automation tool for European SMBs?
  direct_answer: >-
    Automatisch suits European SMBs that want a self-hostable, Zapier-style automation tool without code-first orchestration. It is open-source (AGPL-3.0) and built in Berlin, so EU residency is your deployment choice. It is a weaker fit when you need the largest connector catalogue, a hosted cloud with documented data terms, or low-maintenance vendor-managed operations.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Automatisch is a Berlin-built, AGPL-3.0 open-source Zapier alternative best self-hosted; you gain EU residency control and avoid per-task pricing, but you own hosting, upgrades, backups, and agent governance, and the connector catalogue is small.
  follow_up_questions:
    - What is Automatisch best for?
    - Is Automatisch open source and self-hostable?
    - Who is behind Automatisch and where are they based?
    - What does Automatisch cost?
    - What should European SMBs verify before using Automatisch?
---

## Practical Take

Automatisch is the right call for a European SMB that wants a Zapier-style automation tool it can run on its own infrastructure, and the wrong call for a team that needs hundreds of polished connectors or a fully managed compliance path. It is open-source under AGPL-3.0, built in Berlin (the project started in 2021), and you self-host it, so where the data lives is your decision rather than a vendor's. The honest trade-off is catalogue depth: the model is familiar, the connector list is not deep.

## Short Answer

Automatisch wins when you want operator-friendly, app-to-app flows — form-to-CRM, app-event-to-notification, simple data sync — on a stack you control, without per-task metering. It bites when you expect the connector breadth of Zapier or [n8n](/tools/n8n/): the supported-app list is comparatively small, so a single missing integration can stall a project. There is a commercial Enterprise Edition (the `.ee.` source files), but the Community Edition under AGPL-3.0 is the free, self-hostable core most SMBs will run.

## Best For

SMBs that want self-hostable app-to-app automation without dropping to code-first orchestration. It fits best when one person can own where the runtime is hosted, who has access, how flows are backed up, and who signs off on risky automated writes.

Pricing signal: the Community Edition is free to self-host (a Docker setup is documented in the repo), so there are no seats and no per-operation metering — your real cost is hosting plus operating time. Automatisch advertises a paid cloud, but at review it published no public pricing tiers or data-region detail, so treat the cloud as "confirm directly," not as an off-the-shelf managed plan.

## Avoid If

Teams that need the largest connector catalogue, mature enterprise governance, or a low-maintenance hosted service with signed data terms. Avoid it for sensitive workflows until someone has tested export, restore, permission boundaries, and the incident path. With around 13.9k GitHub stars it is a recognized project, but the ecosystem is smaller and younger than n8n's, so expect fewer pre-built apps and a thinner community-node pool.

Setup burden needs admin ownership: stand up Docker, secure the editor, manage credentials, and keep the runtime patched. The non-obvious trade-off is the AGPL-3.0 licence itself — fine for internal use, but if you fork and modify Automatisch into a service you offer to others, the copyleft terms attach, which is a point to flag to anyone planning to embed it commercially.

## Agent Fit

Delegatable actions: an agent can copy incoming form or webhook submissions into a CRM or spreadsheet, and fire internal notifications from app events, when inputs, credentials, and destination systems are constrained. Keep those flows narrow and prefer queued or draft writes over direct production changes.

Human approval trigger: require approval before any flow creates, updates, or deletes customer records at scale, or sends an external customer-facing message. That boundary keeps a useful automation tool from becoming an uncontrolled data-changing agent.

Audit and recovery: after a bad run, review the flow definition, execution/task history, connected accounts, and the change logs of the systems the flow touched; restore the self-hosted instance from a recent backup if a flow caused bad writes. A bad run should have a named owner and a rollback checklist before the flow is widened.

Agent readiness verdict: adequate for narrow, logged automation rather than broad agent control — webhooks give a stable inbound trigger surface, but there is no well-documented public management API, so programmatic flow control and fine-grained permissions are limited.

## GDPR And Data Handling

- **Vendor jurisdiction:** Automatisch is a German project, built in Berlin (founders Ali Barın and Ömer Faruk Aydın, started 2021), which keeps the project under EU jurisdiction. If you buy the cloud or commercial Enterprise Edition, confirm the exact contracting entity.
- **EU data region:** buyer-controlled when self-hosted — host it in the EU and residency is your deployment's choice. The managed cloud's data region is not publicly documented, so confirm it before sending personal data through it.
- **DPA:** not found publicly. Self-hosting makes you the controller, so there is no upstream processor agreement to sign; for the cloud, request a DPA directly.
- **Subprocessor list:** not found publicly. None applies to a self-hosted instance you run; for the cloud, ask for the subprocessor list before signing.
- **Most important diligence action:** decide and document the hosting model, EU region, backup location, and export/restore test before putting personal data through a flow — and if you use the cloud, get the DPA and data-region commitment in writing.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller and processor, so backups, patching, and access reviews become your responsibility.

## Alternatives

- [n8n](/tools/n8n/) — a source-available, self-hostable automation tool with a far richer app-connector catalogue if Automatisch's list is too thin.
- [Activepieces](/tools/activepieces/) — another open-source, self-hostable option with a friendly builder for operator-led flows.
- [Make](/tools/make/) — a managed, operator-friendly SaaS if you would rather not run infrastructure at all.
- See the [scoring methodology](/methodology/) behind these judgments.
