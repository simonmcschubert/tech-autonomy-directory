---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_listmonk
layout: layouts/article.njk
eyebrow: Tool Profile
title: Listmonk
summary: A fast, self-hosted, AGPL-licensed newsletter and mailing-list manager that puts your subscriber data on your own infrastructure, in exchange for running the email plumbing yourself.
best_for: European SMBs with sysadmin capacity that send high-volume newsletters or transactional mail and want subscriber data on EU infrastructure they control.
avoid_if: Teams that want drag-and-drop lifecycle automation, managed deliverability, and support without running their own server.
permalink: false
source_ids:
  - source_listmonk_overview_2026_06
seo:
  primary_query: Listmonk review
  secondary_queries:
    - Listmonk open source review
    - Listmonk self hosted newsletter
    - Listmonk vs Mailchimp self-hosted
  search_intent: comparison
  target_question: Is Listmonk a good email marketing tool for European SMBs?
  direct_answer: >-
    Listmonk is worth shortlisting for European SMBs that send newsletters or transactional email at volume and have the sysadmin capacity to self-host. As AGPL-3.0 software with a single-binary Go backend and PostgreSQL store, it keeps subscriber data on infrastructure you control. The real catch is that there is no project-run cloud or support: you own SMTP, deliverability, backups, and upgrades.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Listmonk is a free, AGPL-licensed, self-hosted newsletter and mailing-list manager with a strong API and full data control, best for European SMBs with sysadmin capacity who can own SMTP, deliverability, backups, and upgrades themselves.
  follow_up_questions:
    - What is Listmonk best for?
    - Is Listmonk self-hostable and free?
    - Where is Listmonk subscriber data stored?
    - What should European SMBs verify before using Listmonk for marketing email?
---

## Short Answer

Listmonk is a free, open-source, self-hosted newsletter and mailing-list manager: a single Go binary backed by a PostgreSQL database, licensed under AGPL-3.0. It handles subscriber lists, double opt-in, segmentation, campaign analytics, templating, and transactional mail through an API. It was created by Kailash Nadh, CTO of the Indian broker Zerodha, originally to send that company's high-volume email cheaply, and now sits at roughly 21,800 GitHub stars with frequent releases. For a European SMB, the appeal is real data ownership: your subscriber database lives on infrastructure you pick. The catch is that Listmonk only sends through SMTP servers you connect, so deliverability, reputation, bounce handling, backups, and upgrades all become your team's job. There is no project-run cloud and no vendor support line.

## Best For

European SMBs with at least some sysadmin capacity that send newsletters or transactional email at volume and want their subscriber list on EU infrastructure they control rather than in a US SaaS. Listmonk is especially strong when email is a cost centre you want to flatten: it is built for throughput, with multi-SMTP queues and rate limiting, and it scales to large lists without per-contact pricing. Teams that already run PostgreSQL and a VPS or container platform will find it a natural fit.

Pricing signal: the software is free under AGPL-3.0 with no plan tiers, seats, or contact-count limits. Your real cost is operations: a VPS or container host, a transactional-email or SMTP relay provider (Listmonk does not deliver mail itself), backup storage, and the admin time to run upgrades and monitor deliverability. That can be far cheaper than per-contact SaaS at scale, but it is not zero.

## Avoid If

Teams that want lifecycle marketing automation with visual journey builders, managed deliverability, and a support contract should look elsewhere. Listmonk is a sending and list-management engine, not a marketing-automation suite, and nobody is on call for you. Avoid it outright if no one on the team can own SMTP configuration, SPF/DKIM/DMARC, security patching, and restore testing; an unmaintained mail server is a deliverability and security liability, not a saving.

Setup burden is medium to high. Lock-in, by contrast, is low: data sits in a documented PostgreSQL schema and exports cleanly. But "low lock-in" assumes you actually keep tested backups and know how to move the database, which is on you, not a provider.

## Agent Fit

Delegatable actions: an agent can build and refresh subscriber segments using Listmonk's SQL query API (for example, `PUT /api/subscribers/query/lists` to move everyone matching a rule into a list), and it can draft and stage campaigns through the campaigns API so a human reviews them before they go out. Both are well-suited to delegation because the API is comprehensive and the data model is clean and queryable.

Human approval trigger: require a person to approve before any campaign is actually started or sent, and before any bulk delete or blocklist (`POST /api/subscribers/query/delete`, `PUT /api/subscribers/query/blocklist`) runs against the subscriber base. A bad query that sends to the wrong segment, or wipes records, is the kind of mistake that cannot be unsent.

Audit and recovery: campaign and subscriber views are stored in PostgreSQL, and the per-subscriber export endpoint returns profile, list subscriptions, campaign views, and link clicks, so you can reconstruct what an agent touched. Recovery is a database concern: keep a recent `pg_dump`, and you can restore the list and config after a bad run. Because Listmonk has no soft-delete safety net for bulk operations, that backup is your real rollback path.

Agent readiness verdict: adequate to strong for API-driven list and campaign work, weaker on guardrails. The API and structured data are excellent for agents, but there is no sandbox and no managed undo, so safety comes from your own approval gates, scoped API tokens, and backup discipline.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no vendor in the usual sense. Listmonk is independent FOSS maintained by Kailash Nadh, an individual developer in India, with no company entity and no project-run cloud. Any hosting, SMTP, or managed-service provider you add is a separate processor to assess.
- **EU data region:** fully under your control. Self-host the binary and its PostgreSQL database in an EU data centre and your subscriber data stays in the EU; there is no default third party holding it.
- **DPA:** none from the project, and none needed for the software itself because it is not a processor. You will need DPAs from your hosting provider and your SMTP/transactional-email provider, who do touch personal data.
- **Subprocessor list:** not applicable to the software. The relevant subprocessors are whoever you choose to host and to relay mail; document them yourself.
- **Most important diligence action:** pick an EU host and an EU-friendly SMTP/relay provider with a DPA, then prove a backup-and-restore cycle on real data before you migrate a live list. The hard part of GDPR here is not Listmonk; it is your hosting and sending chain plus your own consent and erasure workflows.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for security patching, backups, deliverability, and subscriber-rights handling.

## Alternatives

- [Keila](/tools/keila/) — another open-source, self-hostable newsletter tool with an EU-based project lead, worth comparing if you want a more guided UI and a European maintainer over Listmonk's raw throughput focus.
- Mailchimp or a managed ESP — the right call when managed deliverability, lifecycle automation, and vendor support matter more than self-hosting and per-contact cost control.
- A transactional-only API service (such as a dedicated relay) — if you only need to send transactional mail and do not need list management or campaigns, that is less to run than a full Listmonk install.
- See the [scoring methodology](/methodology/) behind these judgments.
