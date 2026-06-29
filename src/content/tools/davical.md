---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_davical
layout: layouts/article.njk
eyebrow: Tool Profile
title: DAViCal
summary: A mature, self-hosted CalDAV/CardDAV server for teams that want full control over calendars and contacts, on a dated PHP stack with slow development.
best_for: Technical teams that want a dedicated self-hosted CalDAV/CardDAV server for calendars and contacts on infrastructure they control.
avoid_if: Teams that want email, modern groupware UX, a managed cloud, or actively developed software.
permalink: false
source_ids:
  - source_davical_overview_2026_06
seo:
  primary_query: DAViCal self-hosted calendar server
  secondary_queries:
    - DAViCal CalDAV CardDAV server review
    - DAViCal self hosted contacts
    - DAViCal for small business
  search_intent: comparison
  target_question: Is DAViCal a good self-hosted calendar server for European SMBs?
  direct_answer: >-
    DAViCal is a mature, self-hosted CalDAV/CardDAV server that gives European SMBs full control over calendars and contacts, with no vendor cloud, so data residency is entirely your choice. It is calendar and contacts only, not email, and runs on a dated PHP/PostgreSQL stack with slow development. Standard .ics/.vcf data keeps lock-in minimal, but you own all hosting, patching, and backups.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    DAViCal is a long-running, self-hosted CalDAV/CardDAV server for calendars and contacts only; it gives full data control and minimal lock-in through open standards, but runs on an aging stack with slow development, so consider Radicale or SOGo as more modern alternatives.
  follow_up_questions:
    - What is DAViCal best for?
    - Is DAViCal still actively developed?
    - Does DAViCal handle email or only calendars and contacts?
    - How portable is data out of DAViCal?
    - What should European SMBs verify before self-hosting DAViCal?
---

## Practical Take

DAViCal is a sensible choice for a technical European team that wants a dedicated, self-hosted calendar and contacts server and is comfortable owning an aging codebase. It is a community open-source project (GPL), originally written by Andrew McMillan in New Zealand and run under a community support model since 2014, built on PHP and PostgreSQL. There is no vendor and no managed cloud, so where the data lives is entirely your decision. Be honest with yourself about the trade-off: the project is stable and standards-compliant, but development is slow and the stack feels its age.

## Short Answer

DAViCal wins when you specifically need a CalDAV/CardDAV server you control, and want calendars and contacts kept on your own infrastructure with standard clients (Thunderbird, Apple Calendar, DAVx5 on Android) talking to it. It bites when you expect email, a modern web UI, or a polished groupware experience: DAViCal is a protocol server, not a suite, and its admin interface and pace of change show their years. If you want something newer for the same job, [Radicale](https://radicale.org/) is a lighter Python server and [SOGo](https://www.sogo.nu/) is a fuller groupware option with a web client. DAViCal earns its place mainly through longevity, broad client compatibility, and fine-grained sharing.

## Best For

Technical SMBs, IT generalists, and self-hosting-minded teams that want calendars and contacts on infrastructure they own, with delegation and shared-calendar permissions handled at the server. It is most useful when one person can own the PostgreSQL database, keep PHP patched, and run and test backups.

Pricing signal: the software is free under GPL-2.0-or-later. There are no seats, tiers, or metering. Your real cost is hosting plus operating time — a small VPS is enough — so the cash cost is low and the operational cost is the one to plan for.

## Avoid If

Teams that want an email server, a modern interface, or vendor-managed compliance paperwork. DAViCal does not do email, and there is no DPA or subprocessor list to review because there is no vendor. Avoid it, too, if nobody will own security patching and restore testing; an unmaintained self-hosted server holding personal data is a liability, not control.

Setup burden needs admin ownership: provision PostgreSQL (8.2+), install the PHP application, wire up the web server and authentication, and connect clients. The non-obvious trade-off is longevity versus a dated stack — DAViCal has outlived many rivals and will likely keep running, but you are betting on software whose last stable releases are infrequent and whose UI and codebase predate modern expectations. Lock-in is genuinely low: calendars export as .ics and contacts as .vcf over open protocols, so moving to another CalDAV/CardDAV server is realistic.

## Agent Fit

Delegatable actions: an agent can create or update calendar events and contact cards over CalDAV/CardDAV when credentials and the target calendar or address book are tightly scoped, and it can read free/busy data to propose meeting times. Keep early automation to a single dedicated calendar or address book rather than letting it write across shared collections.

Human approval trigger: require approval before deleting events or contacts, before changing sharing or delegation permissions, and before any bulk write across a shared calendar. Those are the actions that turn a helpful agent into a silent data-loss incident.

Audit and recovery: DAViCal's own logging and change visibility are thin, so recovery leans on the database. After a bad run, check the affected calendar or address book, identify changed or removed items, and restore from a recent PostgreSQL dump; then narrow the agent's credentials before re-enabling it. Test that restore path before you trust the agent with anything shared.

Agent readiness verdict: limited. The only stable action surface is the CalDAV/CardDAV protocol itself — there are no webhooks, no OAuth, no admin REST API, and no MCP support — so agent use means scripting against DAV with careful scoping and human gates.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no commercial vendor. DAViCal is a community open-source project; its origin is New Zealand (author Andrew McMillan), but as self-hosted software the legal entity that matters is you, the operator, plus any hosting or support provider you contract.
- **EU data region:** entirely buyer-controlled. Because DAViCal is self-hosted with no vendor cloud, EU residency is whatever your server and database deployment choose.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the data controller, so there is no upstream processor to sign a DPA with. Get one from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with your hosting provider.
- **Most important diligence action:** decide and document where the server and PostgreSQL database run, who owns patching, and how backups are taken and restored — before you put staff or customer contact data through it.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you both controller and processor, so backups, patching, access reviews, and breach handling are your responsibility.

## Alternatives

- [Radicale](https://radicale.org/) — a small, modern Python CalDAV/CardDAV server that is simpler to run if you do not need DAViCal's deeper permission model.
- [SOGo](https://www.sogo.nu/) — fuller groupware with a web client and email integration if you want more than a bare protocol server.
- See the [scoring methodology](/methodology/) behind these judgments.
