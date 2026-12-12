---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_osticket
layout: layouts/article.njk
eyebrow: Tool Profile
title: osTicket
summary: A long-running, GPL-licensed self-hosted helpdesk for email, web, and phone ticket intake, best when you want full data control and can own the MySQL stack yourself.
best_for: Small European teams that want a free, self-hosted support inbox with full control over where ticket data lives, and have someone to own the server, backups, and updates.
avoid_if: Teams that want modern AI-assisted support, deep API automation, or a managed EU-hosted helpdesk without running their own infrastructure.
permalink: false
source_ids:
  - source_osticket_overview_2026_06
seo:
  primary_query: osTicket review
  secondary_queries:
    - osTicket open source helpdesk
    - osTicket self hosted ticketing
    - osTicket for small business
  search_intent: comparison
  target_question: Is osTicket a good customer support tool for European SMBs?
  direct_answer: >-
    osTicket is worth shortlisting for European SMBs that want a free, self-hosted support inbox and have someone to run the PHP/MySQL stack, backups, and updates. It keeps ticket data on infrastructure you choose, which is a real residency advantage. The catch is that it is dated: no native webhooks, a create-only API that blocks deep automation, and no AI assistance. The managed cloud is a US vendor with no published DPA.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    osTicket is a mature, GPL-2.0 self-hosted helpdesk that keeps ticket data on infrastructure you control, but it is dated: the official API only creates tickets, there are no native webhooks or AI features, and the managed cloud is a US vendor with no published DPA or EU region.
  follow_up_questions:
    - What is osTicket best for?
    - Is osTicket self-hostable and good for European SMBs?
    - Can you automate osTicket through its API?
    - Where is osTicket cloud data stored?
---

## Short Answer

osTicket is a mature, open-source helpdesk that turns email, web forms, and phone-logged calls into a shared ticket queue. It is written in PHP on MySQL, released under GPL-2.0, and has run as a project since roughly 2003, with version 1.18.4 shipped in June 2026. For a European SMB, the appeal is straightforward: a free support inbox you can self-host inside your own EU infrastructure, with full control over where ticket data sits. The catch is that it shows its age. There are no native webhooks, the official API can only create tickets (not read, update, or close them), and there is no built-in AI assistance. You are buying durable control, not a modern automation platform.

## Best For

Small European teams that want a no-license-fee support inbox they fully control: shared queues, departments, canned responses, SLAs, and email piping, running on a server you own. It fits best when one person can own the MySQL stack, updates, backups, and access reviews, and when documenting where personal data lives matters more than having the newest features.

Pricing signal: the self-hosted edition is free under GPL-2.0; your cost is hosting and admin time. Enhancesoft's managed cloud edition starts at about $12 per agent per month with a 30-day trial, and a custom-priced virtual appliance exists for teams that want the vendor to run it. The free license is a control signal, not proof of lower total cost once you count your own operations.

## Avoid If

Teams that want AI-assisted triage, suggested replies, or a polished modern agent desktop. osTicket has none of that, and its interface and workflow design feel like the older tool they are. Also avoid it where nobody is clearly accountable for security patching, backups, and restore testing, because unmanaged self-hosting can carry more risk than a well-governed hosted helpdesk such as [FreeScout](/tools/freescout/) or a SaaS like [Help Scout](/tools/help-scout/).

Setup burden is medium to high: you provision PHP and MySQL, configure email piping or IMAP fetch, and maintain it over time. Lock-in is moderate. Data exports cleanly to CSV and a full MySQL dump, but custom fields, plugins, on-disk attachments, and configuration do not all travel in a CSV, so plan a real migration test rather than assuming a one-click move.

## Agent Fit

Delegatable actions: an agent can create new tickets in osTicket from an approved intake channel through the REST API (for example, turning a monitored mailbox or form into structured tickets), and it can produce draft summaries or suggested categorizations from the CSV export of queues and ticket metadata. Keep both narrow: the API is create-only and tied to a fixed source IP, so an agent cannot quietly reassign or close tickets through it.

Human approval trigger: require a person to sign off before any customer-facing reply is sent or any complaint ticket is closed. Because osTicket has no native webhooks and a limited API, most "agentic" workflows run against the database or the UI, where mistakes are harder to reverse, so the approval gate matters more here than in API-rich tools.

Audit and recovery: osTicket keeps a thread and activity history per ticket, and the MySQL database is the recovery unit. After a questionable run, review the affected tickets' thread history and status changes, check agent and department access, and if needed restore from a recent database dump. A scheduled, tested dump plus a named owner is your real rollback path.

Agent readiness verdict: limited. osTicket is fine for narrow, supervised intake automation, but the create-only API, absent webhooks, and no native AI mean it is not a platform for delegated ticket operations. Treat it as a controlled inbox, not an automation surface.

## GDPR And Data Handling

- **Vendor jurisdiction:** osTicket is owned and maintained by Enhancesoft, LLC, headquartered in Alexandria, Louisiana, United States. The code is GPL-2.0; the managed cloud is a US-operated service.
- **EU data region:** self-hosting on EU infrastructure lets you keep all ticket data in a region you control, and the osTicket project does not host or access self-hosted data. The managed cloud has no documented EU region, and the privacy policy states data may be processed outside your home country.
- **DPA:** no public Data Processing Agreement was found at review time. Enhancesoft names a Data Protection Officer (dpo@osticket.com) and references the GDPR, so request a DPA in writing before using the managed cloud with personal data.
- **Subprocessor list:** not published. The privacy policy mentions service providers for hosting, email delivery, spam prevention, and analytics, but lists none; ask for the current list for the cloud plan.
- **Most important diligence action:** if residency matters, self-host in your own EU infrastructure and document where the database, attachments, and backups live; if you use the managed cloud, get the DPA, subprocessor list, and data region in writing first.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [FreeScout](/tools/freescout/) — a more modern self-hosted helpdesk with a shared-inbox feel, if you want a cleaner interface and active extension ecosystem while keeping self-hosting.
- [Help Scout](/tools/help-scout/) — a managed SaaS option when admin capacity is the real bottleneck and you would rather not run a server, at the cost of self-hosting control.
- [Zammad](/tools/zammad/) — another open-source, self-hostable helpdesk with a stronger API and more current workflow design if you want automation room beyond osTicket's create-only API.
- See the [scoring methodology](/methodology/) behind these judgments.
