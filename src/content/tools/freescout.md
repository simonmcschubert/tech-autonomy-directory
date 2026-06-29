---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_freescout
layout: layouts/article.njk
eyebrow: Tool Profile
title: FreeScout
summary: A self-hosted, AGPL-licensed shared inbox and helpdesk in PHP/Laravel, free at the core with paid one-time modules, for small teams that want email support they fully control.
best_for: Small European service teams that want a self-hosted shared inbox and lightweight ticketing they host and control, without per-agent SaaS fees.
avoid_if: Teams that need built-in live chat, mature AI support operations, deep analytics, or a vendor that runs the infrastructure and signs a DPA for them.
permalink: false
source_ids:
  - source_freescout_overview_2026_06
seo:
  primary_query: FreeScout review
  secondary_queries:
    - FreeScout helpdesk review
    - FreeScout self-hosted shared inbox
    - FreeScout Help Scout alternative
  search_intent: comparison
  target_question: Is FreeScout a good customer-support tool for European SMBs?
  direct_answer: >-
    FreeScout is worth shortlisting for small European service teams that want a self-hosted, AGPL-licensed shared inbox with no per-agent fees and full control over where ticket data lives. It is a weaker fit if you need built-in live chat, AI support operations, or a vendor that runs the servers and signs a DPA. The real trade-off is operational: you own hosting, upgrades, backups, and patching.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    FreeScout is a free, self-hosted, AGPL-3.0 shared inbox and helpdesk built in PHP/Laravel, with paid one-time modules and no per-agent cost. It gives European SMBs full data control but moves hosting, backups, patching, and any DPA onto the buyer or their host.
  follow_up_questions:
    - What is FreeScout best for?
    - Is FreeScout open source and self-hostable?
    - How much does FreeScout cost?
    - What should European SMBs verify before using FreeScout?
---

## Short Answer

FreeScout is a self-hosted shared inbox and helpdesk written in PHP on the Laravel framework, licensed under AGPL-3.0 and positioned as a Zendesk and Help Scout alternative. The core is free with no cap on agents, mailboxes, or tickets; extra capability (knowledge base, WhatsApp, advanced SLAs, the API itself) comes as paid one-time modules. For a European SMB, the appeal is straightforward: email-based customer support you run on your own infrastructure, with data wherever you choose to host it, and no per-seat bill. The catch is that "free" stops at the software. You own the server, the upgrades, the database backups, and the security patching, and there is no first-party managed cloud or signed DPA waiting for you. The project is mature for its niche (around 4.4k GitHub stars, running since 2018) but small, and its GitHub organisation now sits under a US company, Caseproof.

## Best For

Small European service teams that want a shared mailbox and lightweight ticketing they genuinely control: one or several mailboxes, internal notes, assignments, tags, saved replies, and a Gmail-like interface that keeps the learning curve short. It fits best when someone on the team (or a chosen host) is comfortable owning a PHP/MySQL application, and when you can document where data is stored, who has access, and how exports work.

Pricing signal: the core application is free and unlimited on agents, mailboxes, and tickets. Paid modules are one-time lifetime licences, with most in the roughly $2–$15 range each (for example Knowledge Base at $12, Workflows at about $15, Kanban at $13, and a separate API & Webhooks module), so a useful stack is tens of dollars, not a recurring per-seat fee. There is no official managed cloud; self-hosting on a small VPS can run under $5 per month plus your own time, while third-party managed FreeScout hosts add their own monthly fee. Confirm current module prices on the modules page before budgeting.

## Avoid If

Teams that need built-in live chat, mature AI support operations, or enterprise-grade reporting and analytics. FreeScout is an email-first shared inbox; live chat, workflows, reporting, and similar capability arrive as separate paid or community modules of varying maturity, not as a polished native suite. Avoid it for sensitive or business-critical support until you have tested export, database restore, and permission boundaries on real ticket history.

Setup burden is real. The web installer, Docker, or Cloudron options lower the first hurdle, but ongoing operation means PHP/Laravel upgrades, MySQL/MariaDB backups, attachment storage, monitoring, and security patching land on your team or your host. On lock-in: the AGPL licence and self-hosting mean the core cannot be taken away from you, but there is no documented one-click full-workspace export, so your real portability guarantee is a tested database backup, not an export button.

## Agent Fit

Delegatable actions: an agent working through the REST API can triage inbound conversations by applying tags and routing them to the right mailbox or folder, and draft suggested replies or internal notes for an agent to review. Both are well-supported by the API (conversations, threads, tags, custom fields, mailboxes) and stay low-risk when inputs and destinations are constrained.

Human approval trigger: require a person to approve before any reply is actually sent to a customer, before a conversation is deleted, and before mailbox routing or user permissions change. Sending and deleting are the actions that turn a helpful triage agent into an uncontrolled writer in front of customers.

Audit and recovery: after a questionable run, review the conversation timeline and thread history (the API exposes per-thread detail), check recent tag, assignment, and routing changes, and confirm a recent database backup exists before expanding the workflow. Because recovery rests on your own MySQL/MariaDB backups rather than a vendor undo, a named owner and a tested restore are the rollback path.

Agent readiness verdict: adequate for triage and draft-reply assistance, but limited for autonomous production work. The API is genuine and webhooks exist, but authentication is API-key only (no OAuth), permissions are role-based rather than fine-grained, there is no sandbox, and the API itself is a paid module. Treat it as a governable assistant behind human approval, not a self-driving support agent.

## GDPR And Data Handling

- **Vendor jurisdiction:** FreeScout is an AGPL-3.0 project whose GitHub organisation and core development now sit under Caseproof, LLC (dba MemberPress), a US company based in Utah. The website names no separate project entity, so confirm who you actually contract with for modules, hosting, or support.
- **EU data region:** with no first-party managed cloud, residency is entirely your choice. Self-host on EU infrastructure or pick an EU-based managed FreeScout host to keep ticket data in the EU; confirm the host's region in writing.
- **DPA:** no public Data Processing Agreement was found for the project. For self-hosting you are the controller and processor, so the DPA that matters is with your hosting provider and any email/storage subprocessors you choose.
- **Subprocessor list:** none published. In practice your subprocessors are whatever you connect (mail server, object storage, third-party host, any module that calls an external service such as WhatsApp).
- **Most important diligence action:** before putting personal data in FreeScout, pin down the exact hosting model and region, sign a DPA with your host, list your own subprocessors, confirm backup location and a tested restore, and assign who owns security patching.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team the party responsible for backups, patching, and access reviews.

## Alternatives

- [Chatwoot](/tools/chatwoot/) — open-source and self-hostable too, but built around omnichannel live chat and messaging if email-only is too narrow.
- [Crisp](/tools/crisp/) — a managed SaaS option with live chat and a vendor that runs the infrastructure and can sign a DPA, if you would rather not own hosting.
- [Zammad](/tools/zammad/) or Help Scout — a more feature-complete self-hosted ticketing system (Zammad) or the polished proprietary SaaS (Help Scout) that FreeScout is modelled on, if you need deeper workflows or a managed vendor.
- See the [scoring methodology](/methodology/) behind these judgments.
