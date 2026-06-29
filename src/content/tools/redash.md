---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_redash
layout: layouts/article.njk
eyebrow: Tool Profile
title: Redash
summary: An open-source, SQL-first BI and dashboarding tool, owned by Databricks and now self-hosted only after its hosted cloud shut down in 2021.
best_for: SQL-comfortable European teams that want self-hosted query sharing and dashboards over their own databases, with data residency under their control.
avoid_if: Teams that want a low-admin managed BI service, governed self-service for non-SQL users, or a vendor actively investing in the product.
permalink: false
source_ids:
  - source_redash_overview_2026_06
seo:
  primary_query: Redash review
  secondary_queries:
    - Redash open source BI review
    - Redash self hosted
    - Redash for small business
  search_intent: comparison
  target_question: Is Redash a good BI and dashboards tool for European SMBs?
  direct_answer: >-
    Redash is worth shortlisting for SQL-comfortable European SMBs that want self-hosted dashboards and query sharing over their own databases, with full control of data residency. It is BSD-licensed and free to run, but Databricks shut down the hosted cloud in 2021, so you now self-host and own all operations. Avoid it if you need low-admin managed BI or governed self-service for non-SQL users.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Redash is an open-source, SQL-first BI tool with about 28.7k GitHub stars, owned by Databricks and self-hosted only since the hosted cloud closed in 2021. Self-hosting gives you EU data residency and low licence cost, but you own hosting, backups, and patching, and vendor product investment is slow.
  follow_up_questions:
    - What is Redash best for?
    - Is Redash still maintained after the Databricks acquisition?
    - Can Redash keep data in the EU?
    - What should European SMBs verify before self-hosting Redash?
---

## Short Answer

Redash is an open-source tool for writing SQL queries, turning the results into visualizations, and assembling them into shared dashboards across 35+ data sources. Founded in 2013 and now BSD-2-Clause licensed, it has roughly 28.7k GitHub stars and a large self-hosted installed base. For a SQL-comfortable European SMB, the appeal is straightforward: point it at your existing PostgreSQL, MySQL, BigQuery, or Snowflake, and get queryable dashboards on infrastructure you control.

The catch is ownership and momentum. Databricks acquired Redash in 2020 and shut down the official hosted cloud in November 2021, so there is no first-party SaaS to buy: you self-host, or you use a third-party managed host. The project still ships releases (v26.3.0 landed in March 2026), but vendor-led investment is modest compared to actively funded BI tools, and Redash is firmly a SQL author's tool, not governed self-service for business users.

## Best For

SQL-comfortable teams that want operational reporting and dashboards over their own databases without sending data to a proprietary BI cloud. Redash shines when analysts or engineers write the queries, schedule refreshes, and share read-only dashboards with the rest of the team. Self-hosting keeps queries, cached results, and dashboards in a PostgreSQL instance you run, which is a real data-residency story for European operators.

Pricing signal: the software is free under BSD-2-Clause. Your costs are infrastructure and time: a small self-hosted instance on AWS runs roughly $25-40 per month in compute before databases and storage, and third-party managed hosts such as Elestio quote around $49 per user per month. There is no first-party hosted plan to buy. The low licence cost is real, but operations are the actual bill.

## Avoid If

Teams that want a low-admin managed BI service, drag-and-drop self-service for non-SQL users, or a vendor visibly investing in roadmap and support. Redash assumes someone writes SQL, and since the hosted cloud closed, it assumes someone runs the server too. If nobody on your side owns upgrades, access reviews, backups, and restore tests, an unmanaged Redash box becomes a quiet liability.

Setup burden is medium to high. Lock-in is low at the data layer (results export as CSV, TSV, Excel, and via the REST API), but there is no first-class workspace export: migrating dashboards between instances relies on the API or copying the underlying PostgreSQL database, so plan migration around that.

## Agent Fit

Delegatable actions: because the REST API mirrors the UI, an agent can refresh a scheduled query and pull its results as CSV or JSON from `/api/queries/{id}/results.csv` for downstream reporting, and it can run a parameterized query to flag a metric anomaly for human review. Keep these to read and refresh operations against scoped data sources, not query authoring on shared dashboards.

Human approval trigger: require a person before an agent edits or deletes a shared query or dashboard, changes a data-source connection, or alters group permissions. Those actions change what every viewer sees and which data sources are reachable, so they are the real blast radius.

Audit and recovery: review query version history, dashboard changes, and group/data-source permissions; alerts can notify via email or Slack when a watched value shifts. Recovery depends on your own discipline, because the durable state lives in Redash's PostgreSQL metadata database. After a bad run, restore that database from a tested backup and tighten the agent's API key and group access before re-enabling the workflow.

Agent readiness verdict: adequate for read and refresh automation through a genuinely complete REST API, but limited for write delegation because permissions are group-coarse, audit logging is thin in the open-source build, and rollback rests entirely on your own backups.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Redash is owned by Databricks, Inc. (San Francisco, California) following the 2020 acquisition; there is no separate operating entity for self-hosted users, who run the BSD-2-Clause open-source code themselves.
- **EU data region:** entirely your choice when self-hosted. Queries, dashboards, and cached results sit in a PostgreSQL database you operate, and live source data stays in your connected databases, so EU residency is an infrastructure decision, not a vendor setting.
- **DPA:** not applicable to pure self-hosting, where you are the processor. No project-level DPA was found; request one from any third-party managed host you use.
- **Subprocessor list:** not published for the project and not applicable to self-hosting. Ask your managed host and any alerting/notification integrations for theirs.
- **Most important diligence action:** confirm where your Redash server and its PostgreSQL metadata database physically run, and that your backup and restore procedure actually works, because that database holds your queries, dashboards, and cached results.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Metabase](/tools/metabase/) — friendlier self-service and a more actively developed product if you want non-SQL users to build their own questions, at the cost of an open-core licence and paid tiers.
- [Apache Superset](/tools/apache-superset/) — a more actively governed open-source BI platform with richer visualization and access control if you can absorb heavier setup and operations.
- [Grafana](/tools/grafana/) — a stronger fit when your dashboards are primarily time-series and operational metrics rather than ad-hoc SQL reporting.
- See the [scoring methodology](/methodology/) behind these judgments.
