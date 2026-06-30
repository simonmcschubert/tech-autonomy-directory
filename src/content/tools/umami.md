---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_umami
layout: layouts/article.njk
eyebrow: Tool Profile
title: Umami
summary: A lightweight, MIT-licensed, privacy-focused web analytics tool that self-hosts on a single PostgreSQL database, assessed for European SMBs through control, data-region, recovery, and agent-governance trade-offs.
best_for: European SMBs that want simple, cookie-free website analytics they can self-host on modest infrastructure and keep entirely in an EU region.
avoid_if: Teams that need deep marketing attribution, funnels, or product analytics, or that have no one to own a self-hosted database.
permalink: false
source_ids:
  - source_umami_overview_2026_06
seo:
  primary_query: Umami review
  secondary_queries:
    - Umami open source review
    - Umami for small business
    - Umami self hosted
    - Umami GDPR
  search_intent: comparison
  target_question: Is Umami a good web analytics tool for European SMBs?
  direct_answer: >-
    Umami is worth shortlisting for European SMBs that want simple, cookie-free
    website analytics they can self-host on a single PostgreSQL database and keep
    in an EU region. It is a weak fit if you need marketing attribution, funnels,
    or product analytics. The real trade-off is depth versus control: Umami Cloud
    runs on US infrastructure, so EU-residency buyers should self-host and own
    backups themselves.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Umami is a lightweight, MIT-licensed, cookie-free web analytics tool that
    self-hosts on a single PostgreSQL database, giving European SMBs full EU data
    control; the managed Umami Cloud is US-primary, and the product trades
    marketing-attribution depth for simplicity.
  follow_up_questions:
    - What is Umami best for?
    - Is Umami self-hostable and GDPR-friendly for European SMBs?
    - Where is Umami Cloud data stored?
    - What should a buyer verify before using Umami with personal data?
---

## Short Answer

Umami is a simple, fast, privacy-focused web analytics tool: page views, referrers, events, and a clean dashboard, with no cookies and no IP addresses stored. It is MIT-licensed, built on Next.js, and self-hosts on a single PostgreSQL database that runs comfortably on a 2 GB VPS, which makes it one of the easier open-source analytics tools to actually run. For a European SMB, the appeal is a cookie-banner-free Google Analytics alternative you can keep entirely on EU infrastructure.

The catch is depth and hosting. Umami deliberately stays shallow: it shows you what happened, not multi-step funnels, cohort retention, or marketing attribution. And the managed Umami Cloud runs on US-based infrastructure, so if data residency is the point, you self-host and take on the database yourself.

## Best For

European SMBs that want straightforward website traffic insight without a consent banner and without surrendering data to Google. The cookie-free, no-IP-storage design means most EU readings let it run on a legitimate-interest basis, and self-hosting keeps every byte in a region you choose. The single-database stack (no ClickHouse, Redis, or queue) is genuinely lightweight to operate compared with heavier open-source analytics.

Pricing signal: self-hosting the MIT build is free of license cost. Umami Cloud has a permanent free Hobby plan (3 websites, 100k events per month, 6-month retention), a Pro plan at about $20 per month for 1 million events, and a Business plan at about $200 per month for 10 million events, with overage billed per event rather than cutting off collection. The free self-host build is a control signal, not proof of lower total cost once you count your own VPS, upgrades, and backups.

## Avoid If

Teams that need marketing attribution, multi-touch funnels, session recordings, or product analytics. Umami is reporting, not investigation; if you are optimizing acquisition spend or studying in-product behavior, a deeper tool will frustrate you less. Also avoid the self-hosted path if nobody owns the database: there is no official export or restore tool for self-hosted instances, so backups and recovery are entirely your team's discipline.

Setup burden is low for the dashboard but real for operations: a self-hosted instance is yours to patch, upgrade, monitor, and back up. Lock-in is mild. Umami Cloud offers a built-in CSV export and the REST API returns all data as JSON, and there is a documented community path to migrate cloud data into a self-hosted instance, but self-hosted backups depend on raw PostgreSQL dumps.

## Agent Fit

Delegatable actions: an agent can pull stats through the REST API (every UI operation is available as a JSON endpoint, authenticated with an API key on Cloud) to draft weekly traffic summaries, and it can register or rename websites and create event tracking definitions from an approved tracking plan. Keep reporting read-only and keep configuration changes scoped to a named project.

Human approval trigger: require a person to sign off before deleting a website or its history, rotating or issuing API keys, or changing data-retention settings. Those are the actions where an agent can quietly destroy analytics history that cannot be recovered without a backup.

Audit and recovery: Umami logs user and team activity and the API exposes account and team management, so you can review who changed what. After a bad run, restore from a recent CSV export or a PostgreSQL dump, re-scope the API key's team permissions, and confirm tracking is still firing on the live site. Because self-hosted instances have no built-in restore, a tested backup is the only real rollback path.

Agent readiness verdict: adequate for read-only reporting and narrow configuration through a clean REST API, but limited for autonomous operation, with no official MCP server, no webhooks, and recovery that depends entirely on your own backups.

## GDPR And Data Handling

- **Vendor jurisdiction:** Umami Software, Inc. is a Delaware C-corporation headquartered in San Francisco. Treat the company and Umami Cloud as a US vendor.
- **EU data region:** self-hosting on EU infrastructure keeps all data in a region you control. Umami Cloud is US-primary (Vercel and Cloudflare in the US, with ClickHouse and a Hetzner secondary), so EU-residency buyers should self-host rather than use Cloud.
- **DPA:** a Data Processing Agreement is publicly available at umami.is/dpa, with subprocessors listed in its Annex 3. Self-hosting needs no DPA from Umami; Cloud does.
- **Subprocessor list:** disclosed within the published DPA (Annex 3); confirm the current US/EU split before committing Cloud to personal data.
- **Most important diligence action:** decide on residency first. If EU data control matters, self-host on your own EU infrastructure and document backups; if you use Umami Cloud, get the DPA, subprocessor locations, and your legitimate-interest assessment in writing.

This is not legal advice and does not certify GDPR compliance. Umami's cookie-free, no-IP-storage design reduces consent obligations under common EU readings, but stricter regulators (for example Germany and Italy) and your own processing context can change that conclusion.

## Alternatives

- [Plausible Community Edition](/tools/plausible-community-edition/) — a similarly lightweight, cookie-free, self-hostable analytics tool; compare the dashboard, licensing, and AGPL terms against Umami's MIT license.
- [Matomo](/tools/matomo/) — more mature and far deeper (goals, funnels, e-commerce, longer track record) if you need real marketing analytics and can run a heavier self-hosted stack.
- [PostHog](/tools/posthog/) — choose this if you actually need product analytics, funnels, and session recording rather than simple website traffic reporting.
- See the [scoring methodology](/methodology/) behind these judgments.
