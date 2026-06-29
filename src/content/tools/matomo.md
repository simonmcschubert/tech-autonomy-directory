---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_matomo
layout: layouts/article.njk
eyebrow: Tool Profile
title: Matomo
summary: An open-source, GDPR-oriented web analytics platform from New Zealand vendor InnoCraft, available as EU-hosted Matomo Cloud or as free self-hosted software you run yourself.
best_for: European SMBs that want a Google Analytics alternative with EU-hosted cloud or full self-hosting, consent-aware reporting, and data they actually control.
avoid_if: Teams that want a free, zero-admin hosted analytics setup and do not need data ownership or consent control.
permalink: false
source_ids:
  - source_matomo_overview_2026_06
seo:
  primary_query: Matomo review
  secondary_queries:
    - Matomo Google Analytics alternative
    - Matomo open source review
    - Matomo self hosted GDPR analytics
  search_intent: comparison
  target_question: Is Matomo a good web analytics tool for European SMBs?
  direct_answer: >-
    Matomo is a strong shortlist candidate for European SMBs that want a Google
    Analytics alternative with real data control: free self-hosting or EU-hosted
    Matomo Cloud on AWS Frankfurt, a public DPA, and consent-aware reporting. The
    real trade-off is cost and effort: Cloud bills by traffic and gets expensive
    above a million hits, while self-hosting hands you upgrades, backups, and
    security.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Matomo is the leading open-source Google Analytics alternative, run as
    free self-hosted software or as EU-hosted Matomo Cloud (AWS Frankfurt) from
    New Zealand vendor InnoCraft. It offers strong export, a public DPA, and
    consent-aware analytics, but Cloud scales by traffic and self-hosting is your
    team's operational burden.
  follow_up_questions:
    - What is Matomo best for?
    - How much does Matomo Cloud cost?
    - Where does Matomo Cloud store data?
    - Is Matomo self-hostable and GDPR-friendly for European SMBs?
---

## Short Answer

Matomo is the leading open-source alternative to Google Analytics, and for a European SMB the appeal is concrete: you can either self-host it for free on your own infrastructure or buy Matomo Cloud, which runs on AWS in Frankfurt with backups in Dublin. Started in 2007 as Piwik and renamed in 2018, it now reports use on more than 1,400,000 websites, so this is a mature, mainstream product, not an experiment. It gives you visit, page, event, goal, and e-commerce reporting with consent and anonymization controls built in.

The catch is twofold. Matomo Cloud bills by traffic ("hits": pageviews, events, downloads, searches), so a busy site can cost far more than the $29/month entry tier suggests. And the free path is self-hosting, which means you own the server, upgrades, backups, and security. Pick the wrong path for your traffic and admin capacity and the "cheap, private analytics" story falls apart.

## Best For

European SMBs that have outgrown the privacy and ownership limits of free hosted analytics and want either a managed EU-hosted option or full self-hosting. Matomo fits teams that need consent-aware, anonymizable reporting they can defend to a DPO, and that value keeping raw visitor data inside infrastructure they choose. The data-ownership story is real: self-hosting keeps everything on your servers, and Cloud keeps it in EU AWS regions under a public DPA.

Pricing signal: the self-hosted Community Edition is free forever with unlimited hits and users. Matomo Cloud starts at $29/month (or $290/year, two months free) for 50,000 hits, scales upward by traffic tier, and moves to sales-led Enterprise pricing above roughly a million hits per month. Premium features like heatmaps, session recordings, and A/B testing are paid add-ons on both paths. Budget for the traffic cliff, not the entry price.

## Avoid If

Teams that want the simplest possible free hosted analytics and do not care about data ownership or consent control: a free SaaS default will be less work. Also avoid self-hosted Matomo if nobody on your side will own security updates, access reviews, and tested restores, because an unpatched self-hosted analytics box holding visitor data is a liability, not an asset.

Setup burden splits by path. Matomo Cloud is a quick start with hosting, updates, and daily backups handled for you. Self-hosting needs a PHP and MySQL/MariaDB server plus ongoing admin. Lock-in is low on paper: data exports cleanly in CSV, TSV, XML, and JSON, and self-hosting gives full database export. But custom dashboards, segments, goals, and any premium-plugin data still need a real migration plan and a tested rebuild.

## Agent Fit

Delegatable actions: an agent can pull scheduled reports and segments through the Reporting API and draft anomaly or weekly-traffic summaries, and it can use the Management APIs to create or update low-risk objects like custom segments, goals, or scheduled email reports when inputs and target sites are tightly scoped. Keep early automation in draft or review mode rather than live config changes.

Human approval trigger: require a person to sign off before an agent deletes a site, user, goal, or historical data, changes data-retention or anonymization settings, or edits the tracking configuration. Those actions either destroy data or alter what you collect, and both have compliance weight.

Audit and recovery: Matomo keeps per-user access controls and you can review goal, segment, and report changes, plus retention and privacy settings, after a questionable run. On Cloud, daily backups give a recovery path; self-hosted, recovery is only as good as the database backup you actually tested. After a bad run, identify changed objects via the Management API, restore from backup where needed, and narrow the API token's permissions before re-enabling.

Agent readiness verdict: adequate. The Reporting and Management APIs are genuinely capable and the data is well structured, but audit trails are partial and destructive actions need hard approval gates, so treat it as a strong reporting surface with a guarded write surface.

## GDPR And Data Handling

- **Vendor jurisdiction:** New Zealand. Matomo is made by InnoCraft Ltd (Wellington, NZBN 6106769); the software is GPL-3.0. New Zealand holds an EU adequacy decision under Article 45 GDPR, so transfers to InnoCraft as processor rely on adequacy rather than SCCs.
- **EU data region:** Matomo Cloud is hosted on AWS in Frankfurt with backups in Dublin (per Cloud DPA v3.0, October 2025). Self-hosting lets you keep data in any EU environment you control. Note that some Matomo FAQ pages describe an AWS New Zealand option, so confirm your instance's exact region in writing.
- **DPA:** public. The Matomo Cloud DPA is published (v3.0) and forms part of the Cloud terms; no separate request is needed for Cloud customers. Self-hosting needs no DPA with Matomo because you are the processor.
- **Subprocessor list:** public. The Cloud subprocessor list names AWS EMEA (Frankfurt/Dublin), Oblivion Cloud Control (Netherlands), and Tideways (Germany), with a 30-day objection window on changes.
- **Most important diligence action:** decide your path deliberately. If you need maximum residency control, self-host in your own EU infrastructure and test backups; if you use Cloud, confirm your data region (Frankfurt vs NZ) and retention settings in writing before sending personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Plausible](/tools/plausible-community-edition/) — a simpler, EU-hosted, cookieless analytics tool if you want lightweight privacy-first metrics without Matomo's depth or self-hosting overhead.
- [PostHog](/tools/posthog/) — broader product analytics with EU hosting and self-hosting, if you need funnels, session replay, and feature flags rather than classic web analytics.
- Google Analytics 4 — the free, mature incumbent if data ownership, EU residency, and consent control are not priorities for your team.
- See the [scoring methodology](/methodology/) behind these judgments.
