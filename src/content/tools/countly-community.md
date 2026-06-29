---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_countly_community
layout: layouts/article.njk
eyebrow: Tool Profile
title: Countly Community
summary: A self-hostable, AGPL-licensed product and web analytics platform (the Community edition, branded Countly Lite) from UK vendor Countly Ltd., aimed at teams that want first-party telemetry under their own control.
best_for: European SMBs that can run their own infrastructure and want self-hosted, first-party product and web analytics without sending behavioural data to a third-party SaaS.
avoid_if: Teams that just want a lightweight website analytics script, or that have no one to own hosting, upgrades, backups, and restore testing.
permalink: false
source_ids:
  - source_countly_community_overview_2026_06
seo:
  primary_query: Countly Community review
  secondary_queries:
    - Countly Community open source review
    - Countly Community self hosted analytics
    - Countly Lite for small business
  search_intent: comparison
  target_question: Is Countly Community a good web analytics tool for European SMBs?
  direct_answer: >-
    Countly Community (now branded Countly Lite) is worth shortlisting for
    European SMBs that can self-host and want first-party product and web
    analytics they control, under an AGPL-3.0 licence and free forever. It is a
    weaker fit if you only need a lightweight site-traffic script or lack anyone
    to own hosting, upgrades, and backups. The real catch is operational
    ownership and the modified-Section-7 branding terms.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Countly Community (Lite) is a mature, AGPL-3.0, self-hosted product and web
    analytics platform from UK vendor Countly Ltd., with a REST API and an
    official MCP server for agents. Self-hosting keeps behavioural data in your
    own EU infrastructure, but you own operations, the licence keeps branding
    and non-commercial restrictions, and the managed Flex cloud runs on
    multi-region GCP.
  follow_up_questions:
    - What is Countly Community best for?
    - Is Countly Community free and open source?
    - Does Countly have an MCP server for AI agents?
    - What should European SMBs verify before using Countly with personal data?
---

## Short Answer

Countly Community is a self-hostable product and web analytics platform built by UK vendor Countly Ltd., now branded "Countly Lite." It tracks sessions, events, funnels, crashes, and push interactions across web, mobile, and desktop, and it stores everything in a MongoDB database you run yourself. Running since roughly 2012-2013 under AGPL-3.0 (with a modified Section 7), it is a mature project with around 5,900 GitHub stars, 215-plus releases, and an official MCP server for AI agents; vendor adoption figures (around 17,000 apps and 3,000 self-hosted servers) are self-reported and worth confirming. For a European SMB, the appeal is first-party behavioural data that never leaves infrastructure you choose. The catch is the licence: Countly markets Lite as a "non-commercial" open-source build, and while any organisation can use it for its own internal analytics, you cannot offer Countly-as-a-service to customers, and you must keep Countly's branding in the UI unless you buy a commercial licence. You also own all the operations.

## Best For

European SMBs that want first-party product and web analytics under their own control and have someone who can actually run the stack. Self-hosting the Community edition keeps event data, identities, and crash reports inside infrastructure you choose, which is a real data-ownership story for teams that do not want behavioural data sitting in a third-party SaaS. It suits product and growth teams that need more than pageviews: events, funnels, retention, and crash reporting in one place.

Pricing signal: the Community edition (Lite) is free forever and self-hosted only, with usage allowed for your own internal analytics regardless of whether your organisation is commercial. If you outgrow self-hosting, the managed Flex private cloud starts at $175 per month on usage-based (not per-seat) pricing, and self-hosted Enterprise is quote-only. The free licence is a control signal, not proof of low total cost once you count hosting, MongoDB operations, and admin time.

## Avoid If

Teams that just want a minimal website analytics script will find Countly heavier than they need; a single-purpose page-analytics tool is a better fit when you only care about traffic. Also avoid it when nobody is clearly accountable for security updates, MongoDB upkeep, access reviews, and restore testing, because unmanaged self-hosting can create more risk than a well-governed hosted tool.

Setup burden is medium to high: you are running a Node.js application plus MongoDB, and keeping both patched. Lock-in is moderate. Data portability is good (CSV/XLSX exports, a Data Export API, and full control of the underlying database), but three specific frictions exist. First, the modified Section 7 of the AGPL licence requires you to keep Countly's name and logo in the UI unless you buy a commercial licence. Second, Lite's "non-commercial" terms let you analyse your own product but forbid offering Countly as a service to customers, so embedding it in a product you resell needs a commercial licence. Third, migration still depends on your plugins, custom scripts, and tracking-plan structure, so test a real export and restore before you standardize.

## Agent Fit

Countly publishes an official MCP server (countly-mcp-server, v1.1.0 as of December 2025) that exposes roughly 134 tools across analytics, app management, crash reporting, and infrastructure, so an agent can connect over MCP rather than hand-rolling REST calls. That is a stronger native agent surface than most analytics tools offer, but breadth cuts both ways: the same server can create, update, and delete apps and run database queries, so scope it deliberately.

Delegatable actions: an agent can pull and summarize analytics through the read and Data Export APIs or the MCP server (for example, generating a weekly retention-and-crash digest from defined app IDs, or flagging events whose volume deviates from a baseline), and it can draft or normalize event-and-segment definitions against an approved tracking plan. Keep the agent on scoped API keys for specific apps, expose only read-and-report MCP tools where you can, and prefer draft outputs over direct dashboard edits.

Human approval trigger: require a person to sign off before an agent changes tracking scripts or SDK configuration, alters data-retention or GDPR/consent settings, runs raw database queries through the MCP server, or deletes historical events, apps, or reports. Those actions are hard to reverse and can silently break collection or destroy history.

Audit and recovery: after a questionable run, review event and view definitions, recent dashboard and configuration changes, export jobs, and retention settings; Countly's user management and per-app keys help you see who or what touched data. Recovery on the Community edition leans on your own MongoDB backups, so a tested, recent backup plus narrowed API permissions is the real rollback path. Re-enable the workflow only after tightening the agent's key scope.

Agent readiness verdict: adequate-to-strong for read, reporting, and tracking-plan assistance through a documented REST API and an official MCP server, but limited for production write delegation until you have tested the permission model, MCP tool scoping, logging, and a real MongoDB restore against your deployment.

## GDPR And Data Handling

- **Vendor jurisdiction:** United Kingdom. Countly Ltd. is registered in England and Wales (company no. 08568329, London), with operations also linked to Turkey. Post-Brexit the UK is a third country under EU GDPR, currently covered by an adequacy decision; the privacy policy is governed by English and Welsh law.
- **EU data region:** for the self-hosted Community edition, residency is entirely your infrastructure choice, so you can keep all behavioural data in the EU. For the managed Flex cloud you can choose a hosting region, but the underlying Google Cloud regions span EU, USA, and Asia, so confirm placement in writing.
- **DPA:** publicly available at countly.com/legal/dpa and incorporated into the Terms of Service; for self-hosting you are the controller and processor, so the DPA matters mainly if you use Flex, Enterprise support, or other Countly-operated services.
- **Subprocessor list:** published at countly.com/legal/subprocessor-list. Notable entries include Google Cloud Platform (infrastructure, EU/USA/Asia) and OpenAI (USA) for the optional AI assistant; review it before enabling AI features or the managed cloud.
- **Most important diligence action:** if residency matters, self-host in your own EU infrastructure and disable any US-routed AI features; if you use Flex, get the chosen region, DPA, and current subprocessor list confirmed before sending personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Matomo](/tools/matomo/) — a self-hostable, privacy-focused web analytics tool if your need is closer to traffic and site analytics than full product telemetry, with a longer track record for that specific job.
- [PostHog](/tools/posthog/) — a self-hostable product analytics suite if you want session replay, feature flags, and experimentation alongside events, at the cost of a heavier platform.
- [Plausible](/tools/plausible-community-edition/) — a lightweight, EU-hosted, GDPR-friendly site analytics option if you only need privacy-respecting traffic numbers without the operational weight of Countly.
- See the [scoring methodology](/methodology/) behind these judgments.
