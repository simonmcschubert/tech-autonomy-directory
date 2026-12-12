---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_lightdash
layout: layouts/article.njk
eyebrow: Tool Profile
title: Lightdash
summary: An open-source, dbt-native BI layer that turns version-controlled metric definitions into self-serve dashboards, with self-hosting and a Google Cloud managed option that offers an EU region.
best_for: dbt-using teams that want governed, version-controlled metrics and self-serve dashboards over their own data warehouse, without per-seat BI pricing.
avoid_if: Teams without dbt or data-engineering ownership that want point-and-click BI on spreadsheets or raw databases out of the box.
permalink: false
source_ids:
  - source_lightdash_overview_2026_06
seo:
  primary_query: Lightdash review
  secondary_queries:
    - Lightdash open source review
    - Lightdash dbt BI tool
    - Lightdash self hosted
  search_intent: comparison
  target_question: Is Lightdash a good BI and dashboards tool for European SMBs?
  direct_answer: >-
    Lightdash is worth shortlisting for European SMBs that already run dbt and
    want governed, version-controlled metrics with self-serve dashboards over
    their own warehouse. It self-hosts under MIT, and the managed Cloud offers
    an EU region. The real catch is the dbt prerequisite: without a dbt project
    and someone to own it, Lightdash is the wrong layer entirely.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Lightdash is an open-source (MIT), dbt-native BI tool that builds dashboards
    from metrics defined in your dbt YAML. It self-hosts or runs as a managed
    Cloud with an EU region, prices by flat subscription rather than per seat,
    and exposes a strong API, CLI, and MCP server for agents. It requires an
    existing dbt project to be worth adopting.
  follow_up_questions:
    - What is Lightdash best for?
    - Is Lightdash open source and self-hostable?
    - Does Lightdash offer an EU data region?
    - Can an AI agent safely use Lightdash through MCP?
---

## Short Answer

Lightdash is an open-source business intelligence tool that sits on top of dbt and your data warehouse. Instead of defining metrics inside the BI tool, you declare them as YAML alongside your dbt models, version-controlled in git, and Lightdash turns those definitions into explorable charts and dashboards. It is licensed MIT, can be self-hosted, and is also sold as a managed Cloud running on Google Cloud with a selectable EU region. The company behind it, UK-based Telescope Technology Limited, raised an $11M Series A led by Accel in late 2024.

For a European SMB, the appeal is a single governed source of metric truth that lives in your own repo and runs over your own warehouse, with flat pricing instead of per-seat BI fees. The catch is the prerequisite: Lightdash only makes sense if you already run dbt and someone owns it. Without that, this is the wrong layer of the stack.

## Best For

Teams that already model their data in dbt and want self-serve analytics without surrendering metric governance to a point-and-click tool. Because dimensions and metrics are defined once in dbt YAML, you avoid the classic BI problem of five dashboards each computing "revenue" slightly differently. Analysts and engineers get a clean explorer; business users get dashboards they can filter without writing SQL.

Pricing signal: the open-source build is free to self-host (unlimited users, MIT). Managed Cloud Pro is a flat subscription (around $3,000/month at review time, billed for unlimited users rather than per seat) and adds SSO, the EU/US region choice, AI agents, and a 1-day support SLA. Enterprise is custom and adds SAML/SCIM, on-prem deployment, and a SOC 2 / HIPAA posture (a BAA add-on is roughly $490/month). The no-per-seat model is genuinely different from Looker or Tableau, but the flat Cloud price is a real cliff for very small teams: below a certain headcount, self-hosting or a cheaper per-seat tool wins on cost.

## Avoid If

Teams without dbt, or without anyone who owns data engineering. Lightdash is not a spreadsheet dashboard tool and not a no-code reporting layer over a raw production database; its whole model assumes a maintained dbt project on a supported warehouse (BigQuery, Snowflake, Redshift, Databricks, Postgres). If you do not have that, the setup burden is the entire data-modelling effort, not just installing Lightdash.

Setup burden: low if dbt is already in place (connect the project, define metrics, deploy), high otherwise. Lock-in is unusually low for BI: because the semantic layer lives in your own git repo as dbt YAML, the metric definitions are portable even if you leave Lightdash, and charts/dashboards can be managed as code via the API and CLI. The data itself never lives in Lightdash at all — it stays in your warehouse.

## Agent Fit

Delegatable actions: Lightdash ships a first-party MCP server (Cloud Pro and Enterprise) plus a full REST API and CLI, so an agent can run queries against defined metrics and return results, and draft new charts or dashboards in a designated space, when its access is scoped to read-mostly roles. Authentication is OAuth 2.0 for interactive use or a Personal Access Token for headless agents, and crucially the MCP respects the agent's own Lightdash permissions and user attributes — an agent can only touch data its account is already allowed to see.

Human approval trigger: require a person before an agent edits a canonical metric definition in dbt (that change ripples into every dashboard), promotes content to a shared or "verified" space, or deletes a chart or dashboard. Those are the actions that turn a helpful analyst-agent into a silent reporting incident.

Audit and recovery: metric and dimension changes are git commits in your dbt repo, so the semantic layer has a real, reviewable history and a clean rollback path (revert the commit). Dashboard and chart changes are weaker — Lightdash does not publicly document per-object version history or a full audit log — so after a questionable agent run, review recently changed content, restore definitions from git, and tighten the agent's role before re-enabling. Because results are never cached or stored by Lightdash, there is no separate data store to clean up.

Agent readiness verdict: strong for the metric layer (code-as-truth in git, permission-respecting MCP, OAuth) and adequate for dashboard editing, where object-level versioning and audit logging are the gaps to confirm against your deployment.

## GDPR And Data Handling

- **Vendor jurisdiction:** United Kingdom. Telescope Technology Limited (company no. 12774445, London) trades as Lightdash, with a US affiliate, Telescope Technologies Inc.; terms are governed by the laws of England and Wales. Post-Brexit the UK is a third country under GDPR, currently covered by an EU adequacy decision.
- **EU data region:** managed Cloud Pro lets you choose an EU deployment on Google Cloud; Enterprise can request a region. Self-hosting keeps everything in infrastructure you control. In all cases the underlying data stays in your own warehouse — Lightdash does not cache or store query results.
- **DPA:** not published as a public link, but Lightdash maintains a SafeBase security center and states it can provide compliance documents on request; request the DPA before using Cloud with personal data.
- **Subprocessor list:** not published as a standalone page; the privacy policy names categories (payment, IT, professional services) and core hosting is Google Cloud. Ask for the current itemised list via the security center.
- **Most important diligence action:** decide where the warehouse lives first — that is your real data-residency boundary — then, if using Cloud, confirm the EU region selection and obtain the DPA and subprocessor list in writing.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Metabase](/tools/metabase/) — a self-hostable, open-source BI tool that works directly on databases without requiring dbt, easier for teams that have not modelled their data yet.
- [Apache Superset](/tools/apache-superset/) — open-source BI with broad chart and SQL support if you want maximum flexibility and are willing to own more configuration and operations.
- [Grafana](/tools/grafana/) — a stronger fit if your dashboards are mainly operational metrics and time-series monitoring rather than dbt-modelled business analytics.
- See the [scoring methodology](/methodology/) behind these judgments.
