---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_zammad
layout: layouts/article.njk
eyebrow: Tool Profile
title: Zammad
summary: An open-source, AGPL-licensed helpdesk from a Berlin vendor, with self-hosting or German-hosted cloud plans, a full REST API, and native webhooks for support teams that want ticket control.
best_for: European SMB support teams that want email, web-form, and multichannel ticketing under clear control, either self-hosted in their own EU infrastructure or on a German-hosted cloud plan.
avoid_if: Teams that want a no-admin SaaS with a deep app marketplace, mature analytics, or the broadest built-in AI suite out of the box.
permalink: false
source_ids:
  - source_zammad_overview_2026_06
seo:
  primary_query: Zammad review
  secondary_queries:
    - Zammad helpdesk review
    - Zammad open source support
    - Zammad vs Zendesk self-hosted
  search_intent: comparison
  target_question: Is Zammad a good customer-support tool for European SMBs?
  direct_answer: >-
    Zammad is worth shortlisting for European SMB support teams that want an open-source, AGPL-licensed helpdesk with self-hosting or German-hosted cloud, plus a full REST API and webhooks. It is a weaker fit if you need a no-admin SaaS, a deep app marketplace, or a broad built-in AI suite. The real trade-off is operational ownership: triage automates well, but customer replies need approval.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Zammad is an AGPL-3.0 open-source helpdesk from Zammad GmbH in Berlin, with hosted cloud plans from EUR 7 per agent per month in a German ISO27001 data center and free self-hosting. Its REST API, webhooks, and per-ticket history make it agent-friendly for triage, but you own backups, upgrades, and security unless on a hosted or paid-support tier.
  follow_up_questions:
    - What is Zammad best for?
    - Is Zammad open source and self-hostable?
    - How much does Zammad cloud cost per agent?
    - What should European SMBs verify before using Zammad?
---

## Short Answer

Zammad is an open-source helpdesk built around shared email, web forms, and multichannel ticketing, developed by Zammad GmbH in Berlin under the AGPL-3.0 licence with the code owned by an independent foundation. For a European SMB, the appeal is concrete: you can self-host the whole system in your own EU infrastructure, or buy a hosted plan that runs in a German ISO27001-certified data center, and the REST API plus native webhooks make it easy to automate. The catch is operational ownership. Self-hosting means your team carries backups, upgrades, monitoring, and security patching; the hosted plan removes most of that but caps agents and features by tier, and the built-in app ecosystem and analytics are thinner than a large proprietary suite.

## Best For

European SMB support teams that want real control over where customer conversations live and how they flow. Zammad fits when you handle email, web-form, and SMS support and want triggers, macros, SLAs, and a knowledge base without committing to a US SaaS, and when you can either run the server yourself or accept the hosted tier's limits. It is strongest where you can document the hosting model, who has access, and who reviews automated actions.

Pricing signal: the self-hosted open-source build is free; paid self-hosted support contracts start at EUR 2,999 per year. Hosted cloud runs EUR 7 per agent per month (annual) on Starter (max 5 agents, email/web-form/SMS only), EUR 16 on Professional (adds chat, Telegram, SLAs, knowledge base), and EUR 25 on Plus (adds WhatsApp, Facebook, phone support, advanced reporting). AI features are an add-on at EUR 0.03 per AI call. The free licence is a control signal, not proof of lower total cost once you count hosting and admin time.

## Avoid If

Teams that want a turnkey, no-admin SaaS with a large app marketplace, mature out-of-the-box analytics, or the broadest native AI support suite. The cheapest hosted tier is deliberately narrow: no chat, Telegram, WhatsApp, SLAs, or knowledge base, so omnichannel teams should budget for Plus from the start rather than discovering the cliff later. Avoid Zammad for sensitive or business-critical workflows until you have tested export, restore, permission boundaries, and your incident support path on real tickets.

Setup burden depends on the path. The hosted cloud is a quick start. Self-hosting is real ownership: servers, database, upgrades, backups, monitoring, and security patches all become your team's job, or a paid support contract's. Lock-in is low by design: the AGPL licence and full REST API mean you can extract tickets, articles, and contacts and move, but test a complete ticket-history migration before you depend on it.

## Agent Fit

Delegatable actions: an agent can triage and route incoming tickets by topic, language, and urgency using Zammad's triggers and tags, and it can draft suggested replies or internal notes for an agent to review. Both map cleanly onto the REST API and webhook surface, which expose tickets, articles, users, and organizations programmatically. Keep these actions narrow and prefer queued or draft output over direct customer-facing writes.

Human approval trigger: require a person to sign off before sending a customer-facing reply, closing or merging a complaint ticket, or editing customer identity and contact records. That boundary keeps a useful triage agent from becoming an uncontrolled writer to customers and to your CRM data.

Audit and recovery: every ticket carries a full change history (status, owner, tags, articles), and admin actions are logged, so you can reconstruct what an agent did and who owned it. On self-hosting you also hold the database and attachment backups directly; on hosted plans, confirm the restore guarantee in the contract. A bad run should have a named owner, a recent backup, and a cleanup checklist before you widen the automation.

Agent readiness verdict: adequate to strong for support triage and drafting, given the documented API, webhooks, granular roles, and per-ticket audit trail; keep customer replies and contact edits behind human approval.

## GDPR And Data Handling

- **Vendor jurisdiction:** Zammad GmbH, Berlin, Germany (HRB 163946B, Amtsgericht Berlin-Charlottenburg). An EU vendor under German and EU law, which is unusually clean for this category.
- **EU data region:** hosted cloud plans run in an ISO27001-certified data center in Germany; self-hosting lets you keep all data in EU infrastructure you fully control.
- **DPA:** available on request from Zammad for hosted/contract customers via their support knowledge base. Get the signed DPA before processing personal data on the hosted plan.
- **Subprocessor list:** no consolidated public subprocessor list was found at review time; the privacy policy names a few third parties for marketing and embedded video, not for ticket data. Ask for the current hosted-plan subprocessor list in writing.
- **Most important diligence action:** decide hosting first. If residency matters most, self-host in your own EU infrastructure; if you use the hosted cloud, get the DPA, the subprocessor list, the data-center location, and the backup/restore terms in writing before go-live.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Chatwoot](/tools/chatwoot/) — open-source, self-hostable support that leans more toward live chat and shared inbox conversations if real-time channels matter more than classic email ticketing.
- [Zendesk](/tools/zendesk/) — the mature, polished proprietary incumbent if a deep app marketplace, analytics, and a no-admin SaaS matter more than self-hosting and EU jurisdiction.
- [FreeScout](/tools/freescout/) — a lighter free/self-hosted email-helpdesk if you want a simpler shared-mailbox tool and can give up Zammad's triggers, SLAs, and multichannel breadth.
- See the [scoring methodology](/methodology/) behind these judgments.
