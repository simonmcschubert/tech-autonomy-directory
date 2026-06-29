---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_radicale
layout: layouts/article.njk
eyebrow: Tool Profile
title: Radicale
summary: A lightweight self-hosted CalDAV and CardDAV server for calendars and contacts, assessed through control, privacy, recovery, and agent-governance trade-offs for European SMBs.
best_for: Small European teams that want a simple, low-resource self-hosted shared calendar and contacts server they fully control.
avoid_if: Teams expecting email, a full office suite, or a managed cloud with someone else owning auth, backups, and uptime.
permalink: false
source_ids:
  - source_radicale_overview_2026_06
seo:
  primary_query: Radicale self-hosted calendar server
  secondary_queries:
    - Radicale CalDAV CardDAV server review
    - self-hosted calendar and contacts for small business
    - Radicale GDPR self-hosted
  search_intent: comparison
  target_question: Is Radicale a good self-hosted calendar and contacts server for European SMBs?
  direct_answer: >-
    Radicale is a strong fit for small European teams that want a lightweight, self-hosted CalDAV and CardDAV server for shared calendars and contacts, and nothing more. It is a French-origin community project under GPLv3 with no managed cloud, so you control where data sits. It is a poor fit for teams expecting email, a full suite, or vendor-managed uptime and backups.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Radicale is a minimalist, low-resource self-hosted calendar and contacts server that stores data as plain .ics and .vcf files for easy portability, but you own hosting, authentication, backups, and recovery, and it handles no email.
  follow_up_questions:
    - What is Radicale best for?
    - Does Radicale handle email?
    - How portable is Radicale data?
    - What should European SMBs verify before self-hosting Radicale?
---

## Practical Take

Radicale is the right call when a small European team wants a shared calendar and contacts server it runs itself, and it is the wrong call for almost anything broader. It is a French-origin community project from the [Kozea](https://radicale.org) ecosystem, authored by Guillaume Ayoub, licensed under GPLv3, and written in Python. There is no vendor cloud and no email feature — it speaks CalDAV and CardDAV, stores everything as plain files, and stays out of the way.

## Short Answer

Radicale wins when the job is narrow: a self-hosted calendar and contacts backend that syncs to standard clients (Thunderbird, iOS, Android DAVx5, Evolution) and stores each calendar and address book as iCalendar (`.ics`) and vCard (`.vcf`) files in a folder. It is genuinely lightweight — a Python service with few dependencies that runs comfortably on a small VPS or a Raspberry Pi. It bites the moment you expect email, group scheduling polish, a web admin UI, or a managed service with someone else on the hook for uptime. Its scope is deliberately calendar and contacts only.

## Best For

Small European teams and IT generalists who want a simple shared calendar and contacts server on infrastructure they control, with minimal moving parts. It is most useful when one person can own hosting, authentication, backups, and the occasional upgrade.

Pricing signal: the software is free under GPLv3 — no seats, no tiers, no metering. Your real cost is hosting plus the operating time to keep it patched and backed up, which for a calendar server with a handful of users is small.

## Avoid If

Teams that need email, a calendar with rich meeting-scheduling and resource booking, or a vendor-managed product with a DPA to sign and an SLA to lean on. There is no managed Radicale cloud, so there is no vendor uptime guarantee and no support desk unless you contract one.

The non-obvious trade-off is authentication. Since version 3.5.0 Radicale's default configuration rejects all authentication attempts (`denyall`), and it has no built-in TLS or heavy access control — the documented production pattern is to run it behind a reverse proxy (nginx, Caddy, Apache) that terminates TLS and handles auth. If nobody on the team is comfortable configuring that, this is not your tool. Avoid it for sensitive data until someone has tested the proxy setup, a backup, and a restore.

## Agent Fit

Delegatable actions: an agent can create or update calendar events and contact cards over CalDAV/CardDAV when credentials and the target collection are tightly scoped, and it can read free/busy or contact data to prepare scheduling suggestions. Because data is plain `.ics`/`.vcf` files, an agent can also generate or reconcile entries before they are written.

Human approval trigger: require approval before deleting a calendar or address book collection, or bulk-modifying events — a mistaken delete against the filesystem store has no in-app undo. Keep destructive operations human-confirmed.

Audit and recovery: there is no rich audit log, so recovery leans on your reverse-proxy access logs and, critically, on filesystem backups. After a bad run, diff the affected `.ics`/`.vcf` files against a recent backup, restore the changed collection, and tighten the agent's credentials before re-enabling.

Agent readiness verdict: limited. CalDAV/CardDAV give a stable, standards-based action surface that agents can use, but the absence of granular permissions, native audit logs, and built-in rollback means governance and recovery are entirely things you build around it.

## GDPR And Data Handling

- **Vendor jurisdiction:** French-origin community open-source project (Kozea / Guillaume Ayoub). There is no commercial vendor or legal contracting entity — governance rests on the volunteer maintainer community.
- **EU data region:** entirely buyer-controlled. Radicale is self-hosted only, so EU residency is whatever infrastructure you run it on; host it in the EU and the data stays in the EU.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the controller and processor, so there is no upstream processor agreement. Get a DPA from any managed-hosting provider you use to run it.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud and no subprocessors. Confirm subprocessors with your hosting provider only.
- **Most important diligence action:** before putting personal data in Radicale, configure and test authentication and TLS via a reverse proxy, then verify a backup and a restore of the collections folder.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you the controller, so authentication, backups, patching, and access reviews are your responsibility.

## Alternatives

- Consider a managed groupware suite (calendar, contacts, and email together) when admin capacity is the real bottleneck and you want a vendor and a DPA.
- Consider a heavier self-hosted groupware platform when you need email, web admin, and meeting scheduling in one place rather than a calendar/contacts-only server.
- See the [scoring methodology](/methodology/) behind these judgments.
