---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_helpy
layout: layouts/article.njk
eyebrow: Tool Profile
title: Helpy
summary: An MIT-licensed, self-hostable helpdesk with tickets, a knowledge base, and community forums, sold alongside a US-based managed cloud by Helpy.io, Inc.
best_for: Small European teams that want a self-hosted support portal (tickets, knowledge base, forums) on their own EU infrastructure and have someone to run a Rails and Postgres app.
avoid_if: Teams that need actively maintained software, modern support automation, or a hands-off managed tool with EU data residency.
permalink: false
source_ids:
  - source_helpy_overview_2026_06
seo:
  primary_query: Helpy review
  secondary_queries:
    - Helpy open source helpdesk review
    - Helpy self hosted helpdesk
    - Helpy for small business
  search_intent: comparison
  target_question: Is Helpy a good customer support tool for European SMBs?
  direct_answer: >-
    Helpy is an MIT-licensed, self-hostable helpdesk with tickets, a knowledge base, and community forums that suits European SMBs wanting a support portal on their own EU infrastructure. The catch is maintenance: the open-source core looks stale, with the last release in 2020. The managed cloud is a US vendor whose DPA still cites the invalidated Privacy Shield, so check residency before trusting it with personal data.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Helpy is an MIT-licensed, self-hostable Ruby on Rails helpdesk (tickets, knowledge base, forums) from US-based Helpy.io, Inc. Self-hosting keeps data in your EU infrastructure, but the open-source core is low-activity and the US managed cloud's DPA still references the invalidated Privacy Shield, so verify maintenance and residency first.
  follow_up_questions:
    - What is Helpy best for?
    - Is Helpy still actively maintained?
    - Where is Helpy's managed cloud data stored?
    - What should European SMBs verify before using Helpy with personal data?
---

## Short Answer

Helpy is an open-source helpdesk built in Ruby on Rails on PostgreSQL, covering email-integrated tickets, a searchable knowledge base, and community discussion forums. The community edition is MIT-licensed and self-hostable; Helpy.io, Inc. (Lehi, Utah) also sells paid self-hosted, private-cloud, and managed cloud editions. For a European SMB, the appeal is a support portal you can run on infrastructure you control, with built-in GDPR right-to-be-forgotten tooling.

The real catch is maintenance. The open-source repository has roughly 2,500 GitHub stars but looks low-activity: the last tagged release (v2.8.0) was February 2020 and the newest visible commit on master was October 2021. That makes Helpy a viable choice only if you are comfortable owning a Rails app that may not get upstream security patches, or paying for a supported edition.

## Best For

Small European teams that want a self-hosted support portal -- tickets, knowledge base, and community forums in one place -- on their own EU infrastructure, and that have the in-house or contracted skills to run a Ruby on Rails and Postgres deployment. The community-forum feature in particular is a genuine differentiator over plain ticketing tools, useful for product or membership-style support.

Pricing signal: the MIT community edition is free to self-host. Supported plans start at about $40 per seat per month on an annual contract for the self-hosted edition (which bundles every feature), with an Enterprise tier quoted on request and cloud plans (Basic and Essential) plus a free account behind a sales contact. The free licence is a control signal, not a low-cost guarantee once you count hosting, upgrades, and admin time.

## Avoid If

Teams that need actively maintained software, modern support automation (AI deflection, advanced routing, deep CRM integrations), or a hands-off managed tool with guaranteed EU data residency. The stale release cadence is the headline reason to be cautious: an unpatched, internet-facing Rails app handling customer PII is a real security liability if nobody owns updates.

Setup burden is medium to high. You are responsible for the Postgres database, email provider wiring, upgrades, monitoring, backups, and restore testing unless you buy a supported or cloud edition. Lock-in is low on paper -- the data lives in a standard Rails/Postgres schema you can dump and export via the API -- but a clean migration still depends on testing knowledge-base content, theming, and configuration portability before you rely on it.

## Agent Fit

Delegatable actions: an agent can draft knowledge-base articles from resolved tickets and recurring questions, and triage incoming tickets by topic and priority into the right queues, when inputs and destinations are tightly scoped. Keep early automation in draft or internal-note mode rather than letting it post public replies.

Human approval trigger: require a person to approve before an agent sends a customer-facing reply, closes a complaint or refund ticket, publishes a knowledge-base article, or anonymizes/deletes a user under a right-to-be-forgotten request. Those are the actions where a silent mistake becomes a customer or compliance incident.

Audit and recovery: review ticket history, status changes, and agent activity in the admin views, and rely on the Postgres database as the source of truth. After a bad run on a self-hosted instance, restore the affected records from a tested database backup, identify what the agent changed, and tighten its API token scope before re-enabling. A recent, tested Postgres dump is your real rollback path.

Agent readiness verdict: limited. The REST API gives a usable action surface for self-hosters, but the low maintenance activity, absence of native AI or MCP support, and unclear cloud export depth mean agent work should stay narrow, approval-gated, and backed by your own backups.

## GDPR And Data Handling

- **Vendor jurisdiction:** Helpy.io, Inc., based in Lehi, Utah, United States. The community edition is MIT-licensed, but the managed cloud and paid editions are sold and operated by this US entity.
- **EU data region:** self-hosting (community, self-hosted, or private-cloud editions) lets you keep data in EU infrastructure you choose. The managed US cloud does not publicly document an EU region, so confirm residency before using it for EU personal data.
- **DPA:** publicly available via Helpy's support portal. Note that it still references the EU-US Privacy Shield framework as a transfer basis -- a framework invalidated by Schrems II in 2020 -- so its transfer mechanism needs to be reconciled against the current EU-US Data Privacy Framework or SCCs before you rely on the cloud.
- **Subprocessor list:** not published; the DPA states the list is available on request to hello@helpy.io (subprocessors cover email delivery, attachment storage, and analytics).
- **Most important diligence action:** if residency matters, self-host in your own EU infrastructure; if you use the managed cloud, get the current subprocessor list, data region, and an updated lawful-transfer basis in writing before sending personal data, and budget for the security patching the open-source core may not receive.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [FreeScout](/tools/freescout/) -- a more actively maintained, MIT-licensed self-hosted help desk if you want a shared-inbox model and a livelier project.
- [Help Scout](/tools/help-scout/) -- a polished managed help desk if a hands-off, supported tool matters more than self-hosting (still verify EU data handling as a US vendor).
- [Intercom](/tools/intercom/) -- if you need modern AI-driven support automation and messaging, accepting a heavier, proprietary platform.
- See the [scoring methodology](/methodology/) behind these judgments.
