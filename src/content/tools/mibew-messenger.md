---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_mibew_messenger
layout: layouts/article.njk
eyebrow: Tool Profile
title: Mibew Messenger
summary: A free, Apache-2.0, self-hosted live chat for websites that stores no personal data by default, suited to teams that want full control of support conversations and will own the PHP/MySQL operations.
best_for: Small European teams that want a self-hosted, no-cost live chat widget for their website and can run a PHP/MySQL server, prize data control, and do not need omnichannel or modern API automation.
avoid_if: Teams that need a multi-channel helpdesk, a modern REST API and webhooks, or a vendor with commercial support, a DPA, and a release cadence faster than once every few years.
permalink: false
source_ids:
  - source_mibew_messenger_overview_2026_06
seo:
  primary_query: Mibew Messenger review
  secondary_queries:
    - Mibew Messenger open source live chat
    - Mibew Messenger self hosted review
    - Mibew Messenger for small business
  search_intent: comparison
  target_question: Is Mibew Messenger a good customer support tool for European SMBs?
  direct_answer: >-
    Mibew Messenger suits European SMBs that want a free, self-hosted website live chat they fully control and store no visitor personal data by default. It fits teams that can run a PHP/MySQL server and do not need omnichannel support. The real catch is project velocity: the latest release is v3.6.0 from May 2023, there is no first-party API, webhooks, hosted option, or vendor DPA, so operations and compliance are entirely on you.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Mibew Messenger is a free, Apache-2.0, self-hosted website live chat written in PHP and MySQL. It stores no visitor personal data by default and gives operator roles and GDPR-oriented chat export/delete, but it is a small, slow-moving community project (v3.6.0, May 2023) with no first-party API, webhooks, hosted service, or DPA, so you own all hosting, patching, and compliance.
  follow_up_questions:
    - What is Mibew Messenger best for?
    - Is Mibew Messenger free and self-hostable?
    - Does Mibew Messenger have an API for automation?
    - What should European SMBs verify before using Mibew Messenger with personal data?
---

## Short Answer

Mibew Messenger is a free, open-source live chat widget you embed on your website so visitors can chat with your operators in real time. It is written in PHP and MySQL, licensed Apache-2.0, and self-hosted only: there is no first-party cloud. For a European SMB, the appeal is unusual control. By default Mibew stores no visitor personal data, you run it on infrastructure you choose, and there are operator groups, canned messages, chat transfer, and a search-scoped chat export/delete plugin built for GDPR cleanup.

The catch is velocity and surface. The latest release, v3.6.0, dates to May 2023, the project carries roughly 476 GitHub stars, and there is no incorporated vendor, no commercial support, no hosted plan, and no modern REST API or webhooks. You get a single-channel website chat and a plugin framework, and you own every server, patch, and backup decision.

## Best For

Small European teams that want a lightweight, no-cost live chat on their own website and have someone who can run a PHP/MySQL stack. It fits when data control matters more than features: a law office, clinic, or shop that wants visitor chat without sending conversation data to a SaaS, and is comfortable that the widget stays on its own pages. Operator groups, canned messages, geo and referral visitor context, and daily statistics cover the basics of staffed website chat.

Pricing signal: the software is free under Apache-2.0 with no per-seat or per-conversation fee. There is no free-versus-paid cliff because there is no paid tier. The real cost is operations: a server, PHP/MySQL upkeep, backups, monitoring, and the staff time to run it. Budget your own hours, not a subscription.

## Avoid If

Teams that need an omnichannel helpdesk that unifies email, social, and chat, or that expect a modern integration story. Mibew is a single-channel website widget. There is no documented first-party REST API, no webhooks, and no Zapier, Make, or n8n connectors; automation means writing PHP plugins or going at the MySQL database directly. If you want a vendor with a DPA, named subprocessors, commercial support, and frequent releases, Mibew is the wrong shape.

Setup burden is medium and ongoing. Standing up the stack is routine for anyone who hosts PHP apps, but a release cadence measured in years means you are responsible for security patching the surrounding PHP, MySQL, and OS yourself. Lock-in is low in the sense that data is an ordinary MySQL database plus a YAML config and plugin folder, so migration uses standard database tooling. The flip side is that all of that portability only helps if you actually maintain tested backups.

## Agent Fit

Delegatable actions: an agent can summarise closed chat transcripts into ticket or CRM notes by reading the exported chat logs, and it can draft suggested replies or canned-message text for operators to approve. Both work because Mibew keeps structured chat history and a search-scoped export, so an agent can consume conversations without touching the live system.

Human approval trigger: require a person to approve before any agent sends a live reply to a visitor, deletes chat records through the bulk-operations plugin, or changes operator accounts and group permissions. Mibew's delete plugin is deliberately powerful for GDPR cleanup, which is exactly why deletion must stay a human-confirmed action.

Audit and recovery: review the chat history, operator activity, and group and permission changes through the admin interface, and keep a recent MySQL dump as your rollback point. Because there is no vendor backup, recovery is whatever your own database backups support; test a restore before you trust an agent near deletion. After a questionable run, diff the database against a known-good dump and tighten the operator account the agent used.

Agent readiness verdict: limited. Mibew is fine as a read-and-draft source for an agent working on transcripts, but with no first-party API, no webhooks, and automation only through custom PHP plugins or direct database access, it is not a tool you delegate live customer conversations to today.

## GDPR And Data Handling

- **Vendor jurisdiction:** an independent open-source community project with no incorporated vendor, no hosted service, and no company to contract with; project roots and maintainers are Russian-language, and there is no EU establishment to rely on.
- **EU data region:** entirely your choice, because Mibew is self-hosted only. Run it on an EU host and the data stays in the EU by construction; there is no vendor cloud region to confirm.
- **DPA:** none exists from the project, and none is needed for pure self-hosting where you are the controller and processor. You will need a DPA from any hosting provider, managed-service vendor, or third party you contract to run or support it.
- **Subprocessor list:** not applicable to the core software; the relevant subprocessors are whoever you choose for hosting, backups, and any notification integrations (for example a Telegram or Mattermost plugin sends chat metadata to those services).
- **Most important diligence action:** confirm your hosting and backup arrangements and configure Mibew's privacy options deliberately. It stores no visitor personal data by default, so add a privacy-policy link in the pre-chat survey, decide whether to collect names or emails, and use the chat export/delete plugin (or the do-not-store plugin) to enforce your retention policy.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team the controller and the operator responsible for patching, backups, retention, and access reviews.

## Alternatives

- [Chatwoot](/tools/chatwoot/) — an open-source, self-hostable support platform with a modern API, multi-channel inboxes, and an active release cadence if you have outgrown a single-channel website widget.
- [Help Scout](/tools/help-scout/) — a managed, multi-channel helpdesk with a DPA and commercial support if you would rather buy a vendor relationship than own the operations.
- [Crisp](/tools/crisp/) — a hosted live chat and messaging suite if you want a quick-start widget with integrations rather than a PHP server to maintain.
- See the [scoring methodology](/methodology/) behind these judgments.
