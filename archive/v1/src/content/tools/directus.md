---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_directus
layout: layouts/article.njk
eyebrow: Tool Profile
title: Directus
summary: A source-available data platform that turns any SQL database into instant REST/GraphQL APIs, an admin studio, and automation flows, with self-hosting or EU-region cloud.
best_for: Small European teams with technical ownership that want to expose an existing SQL database through governed admin tools and APIs they control.
avoid_if: Teams that need a turnkey SaaS, have no one to own hosting and upgrades, or sit above the free-licence revenue and headcount thresholds.
permalink: false
source_ids:
  - source_directus_overview_2026_06
seo:
  primary_query: Directus review
  secondary_queries:
    - Directus open source review
    - Directus for small business
    - Directus self hosted
    - Directus MSCL license
  search_intent: comparison
  target_question: Is Directus a good internal tools platform for European SMBs?
  direct_answer: >-
    Directus is worth shortlisting for European SMBs with technical ownership that want to expose an existing SQL database through governed admin tools and instant APIs, and can self-host or pick the Frankfurt cloud region. It is a weaker fit for teams wanting turnkey SaaS or with no one to run hosting. The real catch: since v12 (May 2026) it is source-available under MSCL, free only under $5M revenue and 50 employees.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Directus turns any SQL database into instant REST/GraphQL APIs, an admin studio, and automation flows, with strong export and self-hosting control. Since v12 (May 2026) it is source-available under the MSCL licence, free only for organisations under $5M revenue and 50 employees, so confirm your licence position before relying on it.
  follow_up_questions:
    - What is Directus best for?
    - Is Directus still open source after the MSCL licence change?
    - Can Directus Cloud keep data in the EU?
    - What should European SMBs verify before using Directus with personal data?
---

## Short Answer

Directus turns an existing SQL database (PostgreSQL, MySQL, SQLite and others) into an instant REST and GraphQL API, a visual admin studio for non-developers, and a no-code automation layer called Flows. For a European SMB sitting on operational data in a database, the appeal is real: you keep your schema and your database, and get a governed admin layer and APIs on top without building them. The project is mature, roughly 36,000 GitHub stars and over 45 million downloads, with its first release back in 2006. The catch arrived in May 2026: with v12, Directus moved off the Business Source License to the source-available MSCL licence. Production use is free only for organisations under $5M in annual revenue and fewer than 50 employees; everyone else needs a paid plan or stays inside the limited free Core tier.

## Best For

Small European teams with at least some technical ownership that already have data in a SQL database and want a governed way to expose it: internal admin panels, structured content, data-entry queues, and APIs for other apps and agents to consume. Self-hosting keeps the whole stack inside infrastructure you choose, which is a genuine control story when someone on the team can run it.

Pricing signal: self-hosting is free under the Open Innovation Grant if you are under $5M revenue and 50 employees, which covers most SMBs. Above the free Core tier limits (3 user seats, 25 collections, 5 flows), paid plans are Team at $499/month billed annually ($599 monthly) and custom-priced Enterprise; Directus Cloud as a managed add-on starts at $99/month. The free licence is a control signal, not proof of low total cost once you add hosting, upgrades, and admin time.

## Avoid If

Teams that want a turnkey, task-specific SaaS, or that have no one accountable for hosting, upgrades, backups, and access reviews. Unmanaged self-hosting can create more risk than a well-governed hosted tool. Also reconsider if you are above the $5M revenue or 50-employee thresholds and have not budgeted for a paid licence, because the free grant no longer applies to you.

Setup burden is medium to high: you are standing up a database-backed platform, modelling collections and permissions, and owning operations unless you take Directus Cloud. Lock-in is moderate. Your data stays in a standard SQL database you can dump and migrate, and the full API plus schema snapshots make export strong, but custom extensions, Flows, and any frontend built against Directus are migration work. The MSCL licence also means each version only becomes GPLv3 four years after release, so older code is open but current code is not.

## Agent Fit

Delegatable actions: because Directus auto-generates a complete REST/GraphQL API and ships a native MCP server (added in v11.13, with OAuth 2.1 for MCP in v12 so an agent can act on behalf of a real user under their own policies), an agent can read and write records through scoped roles, for example triaging and tagging incoming records in a review collection, or enriching draft entries from approved sources. It can also trigger or be triggered by Flows for routine, bounded automations like notifying on a status change.

Human approval trigger: require a person to sign off before an agent runs bulk updates or deletes against production collections, changes roles and permissions, or publishes records that drive a live frontend or external API consumer. Scope agent tokens to a narrow role rather than an admin key.

Audit and recovery: Directus records activity and keeps item revisions, so you can see what changed, who changed it, and revert individual records from history. After a questionable run, review the activity log, roll affected items back via revisions, and on self-hosted restore from a database backup if needed; confirm Cloud backup scope on your plan. Pair that with a scoped, revocable token so you can cut access fast.

Agent readiness verdict: strong for read/write data work behind scoped roles, given the full API, MCP server, granular permissions, and revision history; treat bulk writes and permission changes as human-gated, and test backup and restore before delegating anything irreversible.

## GDPR And Data Handling

- **Vendor jurisdiction:** Directus is published by Monospace, Inc., a Delaware corporation headquartered in Brooklyn, New York. The Directus Cloud agreement is governed by Delaware law. Treat the managed cloud as a US vendor; self-hosting removes the vendor from the data path entirely.
- **EU data region:** self-hosting lets you keep data in EU infrastructure you control. On Directus Cloud, EU residency means selecting the Frankfurt region, which is offered on Professional and Enterprise tiers (on AWS), not on the free Community/Core tier; confirm the region on your plan.
- **DPA:** available through the Directus Trust Center; request and sign it before processing personal data on Directus Cloud.
- **Subprocessor list:** published in the Trust Center, naming infrastructure and service subprocessors including AWS, Northflank, Google, Cloudflare, and SendGrid (verify the current list and processing locations).
- **Most important diligence action:** decide your hosting path first. If residency matters, self-host in your own EU infrastructure or pin the Frankfurt region, then get the DPA, subprocessor list, and backup terms in writing; and confirm whether the free MSCL grant covers your organisation before relying on it in production.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Baserow](/tools/baserow/) — an open-source, EU-hostable database/no-code app builder if you want a simpler spreadsheet-style tool rather than a developer platform over an existing SQL database.
- [NocoDB](/tools/nocodb/) — turns an existing database into a no-code interface like Directus, worth comparing if you want an Airtable-style grid UI over your data.
- [Appsmith](/tools/appsmith/) — a self-hostable internal-tools builder focused on building admin apps and dashboards rather than auto-generating APIs from your schema.
- See the [scoring methodology](/methodology/) behind these judgments.
