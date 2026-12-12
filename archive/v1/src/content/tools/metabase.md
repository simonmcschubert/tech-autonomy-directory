---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_metabase
layout: layouts/article.njk
eyebrow: Tool Profile
title: Metabase
summary: An open-source, self-hostable business intelligence and dashboard tool from US vendor Metabase, Inc., with a free AGPL edition and a managed Cloud that can run in the EU (Frankfurt).
best_for: Small and mid-size European teams that want approachable dashboards and self-serve querying over databases they already own, without a SaaS BI seat bill.
avoid_if: Teams that need a governed semantic layer, fine-grained data permissions, or audit logging on day one without paying for a Pro or Enterprise plan.
permalink: false
source_ids:
  - source_metabase_overview_2026_06
seo:
  primary_query: Metabase review
  secondary_queries:
    - Metabase open source review
    - Metabase for small business
    - Metabase self hosted EU
  search_intent: comparison
  target_question: Is Metabase a good BI and dashboards tool for European SMBs?
  direct_answer: >-
    Metabase is a strong shortlist pick for European SMBs that want approachable
    self-serve dashboards over their own databases. The free AGPL edition is
    self-hostable with no seat limit, and Metabase Cloud can run in the EU
    (Frankfurt) with a DPA and public subprocessor list. The catch: governance
    features like audit logs and row-level security are paid-tier only, and the
    vendor is US-incorporated.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Metabase is an open-source (AGPL) BI and dashboard tool with a free,
    seat-unlimited self-hosted edition and a managed Cloud that offers EU
    (Frankfurt) hosting, a DPA, and a public subprocessor list. It is approachable
    and widely deployed, but audit logs, row/column security, and SSO sit behind
    the Pro and Enterprise plans.
  follow_up_questions:
    - What is Metabase best for?
    - Is Metabase free and self-hostable?
    - Can Metabase Cloud keep data in the EU?
    - What should European SMBs verify before using Metabase with personal data?
---

## Short Answer

Metabase is an open-source business intelligence tool for building dashboards and letting non-engineers ask questions of a database without writing SQL. Released in 2015 and now used by a claimed 50,000+ companies with roughly 48,000 GitHub stars, it is one of the most widely deployed open-source BI tools. For a European SMB, the appeal is concrete: point it at your Postgres, MySQL, or warehouse, and analysts get charts and dashboards in an afternoon. The free AGPL edition runs self-hosted with no per-seat charge.

The catch is that the governance features a business actually needs to delegate analytics safely - audit logs, row- and column-level security, and SSO - are not in the free edition. They start on the Pro plan. And the company behind the managed Cloud, Metabase, Inc., is US-incorporated, which matters if you put personal data in Metabase Cloud rather than self-hosting.

## Best For

Small and mid-size European teams that already have a database worth querying and want self-serve dashboards over it without buying expensive BI seats. Metabase connects to most SQL databases and warehouses, the question builder is genuinely usable by non-technical staff, and the free self-hosted edition removes the seat-count anxiety that makes per-user BI tools expensive as a team grows.

Pricing signal: the open-source AGPL edition is free with unlimited users when you self-host. Metabase Cloud starts at $100/month (Starter: 5 users included, then $6/user/month) and Pro is $575/month (10 users included, then $12/user/month); Enterprise is custom and typically starts around $20,000/year. The cost cliff to watch is governance: row/column security, audit logs, and SSO only appear on Pro and up, so a team that needs those is on at least the $575/month tier or self-hosting the Enterprise edition.

## Avoid If

Teams that need a governed semantic layer, fine-grained data permissions, or audit logging from day one without paying. On the free edition, anyone with database access can largely see what the connection can see, and there is no usage audit trail - both of which are Pro/Enterprise features. If a regulated workflow requires column masking or who-saw-what logs, budget for the paid tier or look elsewhere.

Setup burden depends on the path. Metabase Cloud is a quick start. Self-hosting is straightforward to stand up (a Docker container) but real to operate: someone owns the application Postgres, upgrades, TLS, monitoring, backups, and restore tests. Lock-in is low - serialization exports the full configuration as readable YAML, and query results export to CSV, JSON, and XLSX - but your actual data lives in your own databases, so portability there is your stack's problem, not Metabase's.

## Agent Fit

Delegatable actions: an agent can run saved questions and pull results through the REST API (CSV, JSON, or XLSX from `/api/dataset` and `/api/card/:id/query`), and it can assemble or update dashboard and collection structure programmatically when the target collection and data sources are tightly scoped. Metabase's serialization export also lets an agent snapshot the full config to YAML for review before any change.

Human approval trigger: require a person to sign off before an agent edits a connected data source's credentials, changes permission groups or collection sharing, or alters a canonical saved question that feeds reporting. Those are the changes that silently corrupt what the whole team sees.

Audit and recovery: on Pro/Enterprise, the usage-analytics and audit log show who changed and viewed what; on the free edition you lean on serialization snapshots and your database backups instead. After a questionable run, diff the latest YAML export against a prior one, restore the application database if a dashboard or permission set was damaged, and tighten the API key's group permissions before re-enabling.

Agent readiness verdict: adequate. Metabase has a real, documented REST API and version-controllable config exports, but the audit and permission controls that make delegation safe are gated behind paid tiers - treat the free edition as adequate for read/reporting automation, limited for write-heavy delegation.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Metabase, Inc. is US-incorporated; Cloud and commercial agreements are governed by California law and venued in the Northern District of California. Self-hosting makes you the controller and processor, which sidesteps the vendor-jurisdiction question for the data itself.
- **EU data region:** yes for Cloud - Metabase Cloud can be hosted in EU (Frankfurt), selectable per instance. Self-hosting keeps data wherever your infrastructure runs.
- **DPA:** public. Metabase Cloud's terms include a Data Processing Addendum with EU Standard Contractual Clauses for transfers; the hosting agreement is published at metabase.com/license/hosting.
- **Subprocessor list:** public, at metabase.com/hosting/subprocessors, with a 10-day notice commitment before new subprocessors and a customer objection right.
- **Most important diligence action:** if you use Metabase Cloud, confirm the EU (Frankfurt) region is selected and review the DPA and subprocessor list for the US-entity and AWS exposure; if residency or US-entity reach is a hard line, self-host the AGPL or Enterprise edition in your own EU infrastructure.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Apache Superset](/tools/apache-superset/) - a more code-leaning, fully open-source (Apache-2.0) BI alternative if you want no commercial-license tiers and have the engineering capacity to operate it.
- [Grafana](/tools/grafana/) - the stronger pick if your dashboards are primarily metrics, logs, and operational/time-series monitoring rather than business reporting over SQL tables.
- A managed proprietary BI SaaS (for example a hosted analytics suite) if your real constraint is admin capacity rather than seat cost or data ownership.
- See the [scoring methodology](/methodology/) behind these judgments.
