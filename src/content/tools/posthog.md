---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_posthog
layout: layouts/article.njk
eyebrow: Tool Profile
title: PostHog
summary: An all-in-one product and web analytics platform with usage-based pricing, a generous free tier, a dedicated EU cloud in Frankfurt, and an MIT-licensed but vendor-unsupported self-host option.
best_for: Product-led European SMBs that want event and web analytics, session replay, and feature flags in one platform, billed by usage, with data kept in the EU cloud region.
avoid_if: Teams that only need simple, privacy-light pageview counts, or that want a fully supported self-hosted analytics stack on their own infrastructure.
permalink: false
source_ids:
  - source_posthog_overview_2026_06
seo:
  primary_query: PostHog review
  secondary_queries:
    - PostHog product analytics review
    - PostHog for small business
    - PostHog self hosted
  search_intent: comparison
  target_question: Is PostHog a good web analytics tool for European SMBs?
  direct_answer: >-
    PostHog fits product-led European SMBs that want event analytics, session
    replay, and feature flags in one usage-based platform, with data hosted in
    its EU cloud (AWS Frankfurt). The first million events a month are free. The
    real catch is that the open-source self-host is MIT-licensed but vendor-
    unsupported and free-tier-only, so most teams end up on the US-headquartered
    managed cloud and should sign the self-serve DPA first.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    PostHog is an all-in-one product and web analytics platform with usage-based
    pricing, a 1M-event free tier, and a dedicated EU cloud in Frankfurt. The
    vendor is US-based (PostHog, Inc.), offers a self-serve DPA and public
    subprocessor list, and provides a first-party MCP server for agents. Its
    MIT-licensed self-host is unsupported and not recommended above ~1M
    events/month.
  follow_up_questions:
    - What is PostHog best for?
    - Is PostHog self-hostable and free for European SMBs?
    - Where does PostHog store data in the EU?
    - What should European SMBs verify before using PostHog with personal data?
---

## Short Answer

PostHog is an all-in-one product analytics platform: event and web analytics, session replay, feature flags, experiments, surveys, and a built-in data warehouse, sold as one usage-based product rather than a stack of separate tools. Built by PostHog, Inc. (founded 2020, MIT-licensed core, roughly 32,000 GitHub stars), it appeals to a small European product-led team that wants to understand user behaviour without wiring together five vendors. The catch is twofold: the open-source self-host is real but vendor-unsupported, free-tier-only, and not recommended above about a million events a month, so most teams land on the managed cloud; and that cloud is run by a US company, even though it offers a genuine EU region in Frankfurt.

## Best For

Product-led European SMBs that need behavioural depth, not just pageviews: funnels, retention, session replays to see where users get stuck, and feature flags to ship safely. Consolidating analytics, replay, and flags into one platform with a single event pipeline is the practical win, especially for a lean team that cannot maintain several specialist tools. Choosing PostHog Cloud EU at signup keeps event and person data on AWS infrastructure in Frankfurt.

Pricing signal: usage-based with a deliberately large free tier. The first 1,000,000 events per month are free, plus allowances such as 5,000 session replays and 1 million feature-flag requests; paid usage starts at about $0.00005 per event for the 1–2M band and steps down with volume. The vendor states more than 90% of companies stay on the free tier. Set billing limits early, because usage pricing scales with your traffic, not your headcount.

## Avoid If

Teams that only need a simple, cookie-light pageview counter. PostHog is a full product-analytics platform, and its data model, instrumentation work, and privacy surface are overkill if you just want traffic numbers; a lighter tool like [Plausible Community Edition](/tools/plausible-community-edition/) or [Matomo](/tools/matomo/) is a better fit. Also avoid the self-host path if you want a supported, on-premise analytics stack: PostHog explicitly does not support self-hosted instances, restricts them to free-tier features, and steers production volume to the cloud.

Setup burden on the cloud is moderate (install the snippet or SDK, design a tracking plan, manage consent). Lock-in is mitigated by export depth: batch exports to S3, Postgres, BigQuery, and Snowflake, plus a query API and CSV insight exports move your event and person data out cleanly. Dashboards and configuration are less portable, so leaving means rebuilding views, not losing data.

## Agent Fit

Delegatable actions: an agent can query analytics through the REST query API or PostHog's first-party MCP server (for example, pulling a funnel or retention figure into a report), and create or draft feature flags from a well-scoped prompt. Keep flags rolled out at 0% or to an internal test cohort until a human confirms targeting.

Human approval trigger: require a person before an agent toggles a feature flag to a wider audience, changes an experiment's allocation, edits live tracking or autocapture settings, or deletes dashboards, insights, or historical data. Those are the actions that silently change what real users see or erase analytics you cannot rebuild.

Audit and recovery: PostHog keeps an activity log (exposed via the activity-log API and the data warehouse) that records changes to feature flags, insights, dashboards, and experiments, so you can see what an agent changed and when. Recovery is asymmetric: flag and config changes are reversible by editing them back, but deleted data and historical events are not, which is why a recent batch export to your own S3 or warehouse is the real rollback path.

Agent readiness verdict: adequate to strong for read and analysis work and scoped flag management, thanks to a documented API, OAuth, and a maintained MCP server with an activity log behind it. It is limited for unattended write operations, because flag and experiment changes affect live users and deletions are not reversible, so keep those behind approval.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. PostHog, Inc. is based in San Francisco, California; the terms are governed by California law. There is a UK entity (Hiberly Ltd.), but treat PostHog as a US data processor.
- **EU data region:** yes, genuinely. PostHog Cloud EU is an independent instance on AWS eu-central-1 in Frankfurt; the US cloud (us-east-1) is separate and the two do not share data. The region is fixed at signup, so choose EU before importing any personal data.
- **DPA:** public and self-serve at posthog.com/dpa. PostHog also participates in the EU-US Data Privacy Framework and holds SOC 2 Type II.
- **Subprocessor list:** public at posthog.com/subprocessors; PostHog discloses subprocessors outside the EU (including the US) and keeps the list to a stated minimum.
- **Most important diligence action:** select PostHog Cloud EU at signup, execute the DPA, review the subprocessor list against your data map, and configure event filtering and person-profile settings so you collect the minimum personal data the analysis actually needs.

This is not legal advice and does not certify GDPR compliance. EU residency reduces but does not remove third-country exposure, because the processor is a US company with US subprocessors governed by its DPA.

## Alternatives

- [Plausible Community Edition](/tools/plausible-community-edition/) — EU-based (Estonia), privacy-first, cookieless web analytics if you want simple traffic and behaviour metrics without the product-analytics surface or a US processor.
- [Matomo](/tools/matomo/) — mature, self-hostable web analytics with a longer track record and full on-premise control if data residency on your own infrastructure matters more than session replay and feature flags.
- A focused feature-flagging and experimentation tool (such as GrowthBook or Unleash) if flags and A/B tests, rather than analytics, are the part of PostHog you actually need.
- See the [scoring methodology](/methodology/) behind these judgments.
