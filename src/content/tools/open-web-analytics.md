---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_open_web_analytics
layout: layouts/article.njk
eyebrow: Tool Profile
title: Open Web Analytics
summary: A GPL-licensed, self-hosted web analytics framework in PHP and MySQL, for European teams that want to own their visitor data outright and accept full operational responsibility.
best_for: European SMBs that want to own their web analytics data end to end, can run a PHP/MySQL server, and value data residency control over polished reporting.
avoid_if: Teams that need a managed service, vendor support, or modern reporting and prefer not to patch and back up a server themselves.
permalink: false
source_ids:
  - source_open_web_analytics_overview_2026_06
seo:
  primary_query: Open Web Analytics review
  secondary_queries:
    - Open Web Analytics open source review
    - Open Web Analytics for small business
    - Open Web Analytics self hosted
  search_intent: comparison
  target_question: Is Open Web Analytics a good web analytics tool for European SMBs?
  direct_answer: >-
    Open Web Analytics is worth shortlisting for European SMBs that want fully owned, self-hosted web analytics and can run a PHP and MySQL server. Because there is no SaaS, you control data residency completely, but you also own patching, backups, and recovery. The real catch is project size: roughly 2.7k GitHub stars, infrequent releases, and one primary maintainer, so treat it as durable but lightly resourced.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Open Web Analytics is a GPL-2.0, self-hosted PHP/MySQL analytics tool that gives European SMBs full data ownership and residency control, with no managed option; it suits teams that can run and patch a server, but its small maintainer base and dated reporting mean you verify the release cadence and own backups yourself.
  follow_up_questions:
    - What is Open Web Analytics best for?
    - Is Open Web Analytics self-hostable and GDPR-friendly?
    - How do you export data from Open Web Analytics?
    - What should European SMBs verify before relying on Open Web Analytics?
---

## Short Answer

Open Web Analytics (OWA) is a free, open-source web analytics framework written in PHP on a MySQL database, created by Peter Adams and licensed under GPL-2.0. It tracks pageviews, visits, e-commerce events, clickstreams, and configurable actions across multiple sites from a single self-hosted server, with a WordPress plugin and a PHP SDK for instrumentation. For a European SMB, the appeal is total data ownership: there is no vendor SaaS, so analytics data sits in a database you control. The catch is scale. With roughly 2.7k GitHub stars, around 488 forks, and a latest stable release of 1.8.1 in September 2024, it is a long-lived but small, sponsorship-dependent project with one primary maintainer and infrequent releases.

## Best For

Small European teams that want to own their web analytics outright and already have, or can contract, someone to run a PHP/MySQL stack. If your priority is keeping visitor data inside infrastructure you choose rather than handing it to a US analytics SaaS, OWA delivers that directly: install it, point the JavaScript tracker at it, and the data never leaves your server. Its privacy controls help here too, including IP anonymization, optional geolocation, and respect for Do Not Track.

Pricing signal: the software is free under GPL-2.0, with no paid tier, no per-seat cost, and no vendor invoice. The real cost is operations, not licensing. Budget for a server, MySQL and PHP upgrades, monitoring, backup storage, and the admin hours to keep it patched and restorable.

## Avoid If

Teams that want a managed service, a support contract, or modern, actively-developed reporting. OWA has no hosted offering and no commercial vendor behind it, so there is no one to call. Reporting and UI feel dated next to current privacy-first analytics, and the slow release cadence means you should confirm the project is still receiving the security fixes you need before you commit.

Setup burden is medium to high. You own the server, the database, PHP/MySQL version compatibility, and the upgrade path. Lock-in is low in principle because the data is in your own MySQL database and reachable via the REST API, but there is no one-click export archive, so any migration means scripting against the API or querying the database directly, plus re-creating tracking config and modules.

## Agent Fit

Delegatable actions: an agent can pull report, visit, and clickstream data through the JSON REST API to draft weekly traffic summaries or flag anomalies, and it can register or remove tracked sites and provision OWA users via the API when inputs are tightly scoped. Keep these read-heavy and queue any write to a review step.

Human approval trigger: require a person to sign off before changing or removing tracking scripts on live pages, deleting a tracked site, or altering data-retention and anonymization settings. Those actions can silently break collection or expand what personal data you store, so they should never be fully automated.

Audit and recovery: OWA stores everything in MySQL you control, so recovery is a standard database restore from a tested backup, and you can diff site config, user roles, and tracker settings to find what an agent changed. There are no rich built-in audit logs, so pair API access with your own request logging and database backups before delegating writes. The REST API authenticates with HMAC-SHA256 signed requests, which lets you scope and rotate agent credentials.

Agent readiness verdict: adequate for read-only reporting and tightly scoped admin via the API, but limited for autonomous operation given thin audit logging, no webhooks, and no native MCP or natural-language interface.

## GDPR And Data Handling

- **Vendor jurisdiction:** independent open-source project led by original author Peter Adams; no commercial legal entity, managed service, or support vendor was identified. If you buy hosting or installation help, assess that provider separately.
- **EU data region:** fully under your control. There is no SaaS, so residency depends entirely on where you place the server and MySQL database; host both in the EU to keep data in-region.
- **DPA:** not applicable to pure self-hosting, since no third party processes the data. If you use a managed host or support provider, get a DPA from them.
- **Subprocessor list:** none for self-hosting. The exception is the optional MaxMind GeoIP module; if you enable geolocation, review that data flow, or disable the module to avoid it.
- **Most important diligence action:** before relying on OWA, confirm the project is still shipping security fixes, then prove your own backup and restore on real data, since recovery is entirely your responsibility.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, backups, anonymization settings, and access reviews.

## Alternatives

- [Matomo](/tools/matomo/) — a far more actively developed, larger self-hosted analytics project with a managed cloud option and richer reporting, if you want OWA's ownership story with more resources behind it.
- [Plausible Community Edition](/tools/plausible-community-edition/) — a lightweight, privacy-first analytics tool with EU hosting, if you want simple, GDPR-friendly metrics without running a PHP/MySQL server.
- [Umami](/tools/umami/) — a modern, self-hostable analytics option with a cleaner UI and lighter operational footprint than OWA.
- See the [scoring methodology](/methodology/) behind these judgments.
