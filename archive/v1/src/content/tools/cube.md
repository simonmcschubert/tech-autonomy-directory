---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_cube
layout: layouts/article.njk
eyebrow: Tool Profile
title: Cube
summary: An open-source semantic layer that defines metrics once in code and serves them to BI tools, apps, and AI agents over SQL, REST, GraphQL, and MCP, with self-hosted Cube Core or managed Cube Cloud.
best_for: Data-capable European teams that want one governed, version-controlled metrics definition feeding dashboards, embedded analytics, and AI agents from their own warehouse.
avoid_if: Small teams that want out-of-the-box reporting and charts without standing up a semantic layer and warehouse.
permalink: false
source_ids:
  - source_cube_overview_2026_06
seo:
  primary_query: Cube review
  secondary_queries:
    - Cube semantic layer review
    - Cube open source review
    - Cube for small business
  search_intent: comparison
  target_question: Is Cube a good BI/semantic-layer tool for European SMBs?
  direct_answer: >-
    Cube is worth shortlisting for data-capable European SMBs that want one
    governed metrics definition, kept as version-controlled code, feeding
    dashboards, embedded analytics, and AI agents over SQL, REST, GraphQL, and
    MCP. It is a developer tool, not a turnkey BI app, and the vendor is
    US-based. The real catch is that you still need a warehouse and a BI front
    end on top, so Cube adds governance, not a finished reporting product.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Cube is an open-source, Apache-2.0 semantic layer that defines metrics once
    in code and serves them to BI tools, apps, and AI agents over SQL, REST,
    GraphQL, and an MCP server. The model lives in your Git repo and data stays
    in your warehouse, so portability is strong, but the vendor is US-based and
    Cube is a building block, not a finished dashboard product.
  follow_up_questions:
    - What is Cube best for?
    - Is Cube open source and self-hostable?
    - Where does Cube Cloud store data, and is an EU region available?
    - What can an AI agent safely do through Cube?
---

## Short Answer

Cube is a semantic layer: you define metrics, dimensions, and access rules once in code, and Cube serves them consistently to BI tools, custom apps, and AI agents over SQL (Postgres-compatible), REST, GraphQL, and an MCP server. The open-source Cube Core is Apache-2.0 (the client is MIT), first open-sourced in 2019 out of the Statsbot project, with roughly 18,000-20,000 GitHub stars. The managed Cube Cloud, run by US-based Cube Dev, Inc., launched in 2021. For a European SMB, the appeal is one governed source of truth for numbers that every consumer, human or agent, has to go through.

The catch is what Cube is not. It is not a dashboard, not a warehouse, and not a turnkey reporting app. You bring the warehouse (or database) underneath and a BI or app front end on top. Cube sits in the middle and enforces consistency. That is valuable, but only if you have the data team to define and maintain the model.

## Best For

Data-capable teams that are tired of every dashboard, spreadsheet, and app computing "revenue" or "active customer" slightly differently. Cube lets you define each metric once, in version-controlled YAML or JavaScript that lives in your own Git repo, and then guarantees that Power BI, an embedded chart, and an AI agent all return the same number under the same access rules. The model-as-code approach is the genuine reason to pick it over a closed BI suite: governance is reviewable, diffable, and portable.

Pricing signal: open-source Cube Core is free to self-host. Cube Cloud has a free tier for development and testing (shared deployments only), then Starter from about $40 per developer/month, Premium from about $80 per developer/month, and custom-priced Enterprise (the only tier with Azure and all-region support). Crucially, Cube Cloud also meters infrastructure as Cube Consumption Units (CCUs) on top of seats, so your real query and pre-aggregation load, not the per-developer number, drives the bill. Model expected usage before committing.

## Avoid If

Small teams that want simple, out-of-the-box reporting with built-in charts and no engineering. Cube produces no visualizations of its own; without a warehouse below and a BI tool above, there is nothing to look at. If you do not already have a data warehouse and someone comfortable writing data models, a self-serve BI app will get you to a dashboard far faster.

Setup burden is medium to high: you connect a data source, write the semantic model, and wire up consumers. Lock-in is low on the part that matters, because the model is code you own and the data stays in your warehouse. But adopting Cube means adopting a whole layer, and the operational responsibility for self-hosted Core (upgrades, scaling pre-aggregations, monitoring, backups) is yours unless you pay for Cloud.

## Agent Fit

Delegatable actions: an agent connected through Cube's MCP server or SQL API can answer governed analytics questions in natural language (translating a request into a Semantic SQL query the model validates) and assemble recurring metric summaries or anomaly flags for review. Because every query passes through the semantic layer, the agent can only touch metrics you have defined and is bound by the same access policies as a human, which is a meaningfully safer surface than handing an agent raw warehouse credentials.

Human approval trigger: require a person to sign off before changing the semantic model itself, especially canonical metric definitions, joins, or access policies. A bad edit to the model silently changes every downstream number at once, so model changes belong in pull-request review, not in an agent's autonomous scope.

Audit and recovery: the data model is version-controlled, so any change is a Git diff you can review and revert; that is your primary rollback path. For runtime, review query history and access-policy enforcement, and on Cube Cloud check RBAC and the audit trail (Cube reports a SOC 2 Type 2 examination for Cloud). After a questionable run, revert the model commit, tighten the agent's access policy and OAuth scope, and re-enable.

Agent readiness verdict: strong for governed, read-oriented analytics delegation. Cube's deterministic access policies, OAuth-authenticated MCP server, and model-as-code rollback give an agent a constrained, auditable surface that most BI tools cannot match. It is weaker as a place for agents to write or act, which is appropriate, since it is a read/query layer by design.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Cube Cloud is operated by Cube Dev, Inc., headquartered in San Francisco; the open-source Cube Core (Apache-2.0) can be self-hosted entirely under your control.
- **EU data region:** for Cube Cloud, regions run on AWS, GCP, or Azure (Azure is Enterprise-only), and single-tenant deployments let you pick the region; confirm an EU region in writing on your plan. Self-hosting Core keeps compute wherever you run it, and your source data stays in your own warehouse either way.
- **DPA:** not published for download. Cube references EU Standard Contractual Clauses available on request at privacy@cube.dev; request a signed DPA before using Cube Cloud with personal data.
- **Subprocessor list:** available through the Cube trust center (trust.cube.dev), which is a gated portal; request access and review the list against the cloud providers and regions you intend to use.
- **Most important diligence action:** decide where the data physically lives. If residency matters, self-host Core in your EU infrastructure or pin Cube Cloud to an EU region, and confirm that Cube only queries (does not durably store) your warehouse data beyond its pre-aggregation cache.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts region and access in your hands but makes upgrades, scaling, and backups your team's responsibility.

## Alternatives

- [Metabase](/tools/metabase/) — if you want an actual self-hostable dashboard and self-serve BI app rather than a headless layer to build on top of.
- [Apache Superset](/tools/apache-superset/) — open-source BI with charts and dashboards built in, when you need visualization out of the box rather than a metrics API.
- dbt's semantic layer — if your governance already lives in a dbt project and you want metrics defined alongside transformations rather than as a separate service.
- See the [scoring methodology](/methodology/) behind these judgments.
