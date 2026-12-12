---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_plausible_community_edition
layout: layouts/article.njk
eyebrow: Tool Profile
title: Plausible Community Edition
summary: The AGPL-licensed, self-hosted edition of Plausible, a lightweight cookie-free Google Analytics alternative from Estonian vendor Plausible Insights OÜ, running on your own Postgres and ClickHouse.
best_for: Small European teams that want simple, privacy-first, cookie-free traffic analytics they fully self-host, and can own the Postgres and ClickHouse operations behind it.
avoid_if: Teams that need deep product analytics, the Stats API, SSO, or a managed service with no infrastructure to run.
permalink: false
source_ids:
  - source_plausible_community_edition_overview_2026_06
seo:
  primary_query: Plausible Community Edition review
  secondary_queries:
    - Plausible Community Edition self hosted
    - Plausible CE open source analytics
    - Plausible Community Edition for small business
  search_intent: comparison
  target_question: Is Plausible Community Edition a good web analytics tool for European SMBs?
  direct_answer: >-
    Plausible Community Edition is a strong fit for European SMBs that want simple, cookie-free,
    privacy-first web analytics they fully self-host, from an Estonian (EU) vendor under AGPL.
    The catch is that CE drops paid-cloud features, most importantly the Stats API, SSO, and funnels,
    and you own the Postgres plus ClickHouse hosting, backups, and upgrades. If admin capacity is
    thin, the EU-hosted managed cloud is the lower-effort path.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Plausible Community Edition is the free, AGPL-licensed, self-hosted build of Plausible, a
    cookie-free Google Analytics alternative from Estonian vendor Plausible Insights OÜ. It is well
    suited to privacy-first European SMBs who can run Postgres and ClickHouse, but CE excludes the
    Stats API, SSO, and funnels, and you own backups and upgrades.
  follow_up_questions:
    - What is Plausible Community Edition best for?
    - What does CE leave out compared to Plausible Cloud?
    - Where does Plausible keep data, and is there a DPA?
    - What can an agent safely do with Plausible Community Edition?
---

## Short Answer

Plausible Community Edition (CE) is the free, AGPL-3.0 build of Plausible, the cookie-free, lightweight Google Analytics alternative made by Plausible Insights OÜ in Tartu, Estonia. It runs as three Docker containers, the Elixir app plus PostgreSQL for accounts and ClickHouse for events, on infrastructure you control. For a privacy-conscious European SMB, the appeal is real: no cookies, no consent banner needed for analytics, no personal data stored, and an EU vendor with no US CLOUD Act exposure. The project dates to 2018 and the main repository carries roughly 27,000 GitHub stars, so this is an established tool rather than an experiment.

The catch is what CE leaves out. CE ships as a long-term release roughly twice a year and deliberately omits paid-cloud features: the Stats API, single sign-on, funnels, ecommerce revenue, and the Sites API are all cloud-only. So is support. If you want those, or you simply do not want to run a ClickHouse database, the managed cloud is the same software without the operations bill.

## Best For

Small European teams that want straightforward, privacy-first traffic reporting, page views, sources, top pages, goals, without the weight and consent overhead of Google Analytics, and that have someone who can own a Docker, Postgres, and ClickHouse stack. CE is at its best when the team can document where data sits, keep the deployment patched, and treat backups and restore tests as routine.

Pricing signal: CE is free and AGPL-licensed; your cost is operations (a small VPS, storage, monitoring, upgrades, and admin time). For comparison, the managed cloud that runs the identical code starts at $9 per month for the Starter plan (up to 10k monthly pageviews), $14 for Growth, and $19 for Business (which is the tier that unlocks the Stats API and funnels), billed monthly or annually with two months free on yearly. Use those numbers as the break-even check: if a few dollars a month buys away the database operations, self-hosting may be the more expensive choice once your time is counted.

## Avoid If

Teams that need deep product analytics, behavioural funnels, ecommerce revenue attribution, SSO, or programmatic stats access. The single most consequential CE limitation for technical buyers is that the Stats API is a paid Business cloud feature and is not included in CE, so you cannot pull breakdowns programmatically from a self-hosted instance. Also avoid CE when nobody is clearly accountable for ClickHouse upgrades, security patches, and restore testing; an unmanaged self-hosted analytics box is more risk than a well-run hosted one.

Setup burden is moderate: the Docker Compose path is documented and quick to stand up, but production ownership of two databases (one of them ClickHouse) is the ongoing cost. Lock-in is low on the data itself, CSV export and direct ClickHouse access keep your history portable, but there is no one-click backup or restore, so migration and recovery are scripts you write and test yourself.

## Agent Fit

Delegatable actions: an agent can ingest data through the Events API to record custom events and pageviews against a defined tracking plan, and it can pull the CSV exports (per-report ZIPs or the full data export) on a schedule to feed weekly traffic or anomaly summaries into a report or dashboard. Keep credentials scoped to a single site and keep outputs as drafts rather than published reports.

Human approval trigger: require a person to sign off before an agent edits or deploys the tracking snippet on production pages, changes goals or custom-property definitions, or deletes a site or its history, because in CE that history has no built-in undo. Those are the changes that silently break reporting or destroy data.

Audit and recovery: CE keeps user-action logging thin, so your real safety net is operational. Snapshot the Postgres database (accounts, sites, goals) and back up the ClickHouse events store on a tested schedule; after a questionable run, compare current goals and tracking config against the last known-good snapshot, restore ClickHouse if event data was corrupted, and reduce the agent's API token scope before re-enabling it.

Agent readiness verdict: limited. CE has no Stats API, no webhooks, and no OAuth, so the safe automation surface is essentially the Events API for ingestion plus scheduled CSV pulls. Treat it as a privacy-friendly data source an agent reads from and reports on, not a system an agent manages.

## GDPR And Data Handling

- **Vendor jurisdiction:** Estonia. The software is published by Plausible Insights OÜ (Tartu, registry no. 14709274, VAT EE102324299), an EU company with no US CLOUD Act exposure. CE itself is AGPL-3.0 software you self-host.
- **EU data region:** entirely your choice when self-hosting CE, residency follows wherever you place the Postgres and ClickHouse containers, so host them in the EU if that matters. The vendor's separate managed cloud processes and stores all data in the EU and states data never leaves it.
- **DPA:** not applicable to pure self-hosting, where you are the controller and processor; the vendor does publish a public DPA at plausible.io/dpa that applies automatically to managed-cloud customers. Get a DPA from any third party that hosts or operates CE for you.
- **Subprocessor list:** not applicable to self-hosted CE. The vendor publishes its managed-cloud subprocessors (Hetzner in Germany, Bunny in Slovenia, UpCloud in Finland, plus payment and email services) at plausible.io/privacy#subprocessors.
- **Most important diligence action:** if you self-host, confirm where your Postgres and ClickHouse data physically sits and that your backup and restore actually work; if you use the managed cloud, the DPA, subprocessor list, and EU-only hosting are already published, so verify they match your obligations.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Matomo](/tools/matomo/) — the heavier, more feature-complete self-hostable analytics platform if you need funnels, e-commerce, heatmaps, and deeper segmentation, at the cost of a larger footprint to run.
- The Plausible managed cloud (same code, EU-hosted, from $9 per month) if you want Plausible's simplicity and the Stats API, SSO, and funnels without operating ClickHouse yourself.
- A privacy-first hosted alternative such as Fathom or Simple Analytics if you want cookie-free reporting as a managed service and admin capacity is the real bottleneck.
- See the [scoring methodology](/methodology/) behind these judgments.
