---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_tooljet
layout: layouts/article.njk
eyebrow: Tool Profile
title: ToolJet
summary: An open-source, self-hostable low-code platform for building internal tools, dashboards, and admin panels, with a managed cloud and an AGPL community edition.
best_for: Technical ops teams that want to build internal dashboards and admin actions on a self-hostable platform they control, as an open-source alternative to Retool.
avoid_if: Teams that need a turnkey no-code SaaS process app, or that have no one to own hosting, upgrades, and restore testing for a self-managed deployment.
permalink: false
source_ids:
  - source_tooljet_overview_2026_06
seo:
  primary_query: ToolJet review
  secondary_queries:
    - ToolJet open source Retool alternative
    - ToolJet self hosted
    - ToolJet for small business
  search_intent: comparison
  target_question: Is ToolJet a good internal tools builder for European SMBs?
  direct_answer: >-
    ToolJet is worth shortlisting for European SMBs that want a self-hostable, open-source internal-tools builder and have the technical capacity to run it, positioned as a Retool alternative under AGPL-3.0. The real catch is operations: self-hosting gives genuine data control, but you own upgrades, backups, and restore tests, and audit logs are enterprise-only. The managed cloud has no documented EU data region.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    ToolJet is an AGPL-3.0, self-hostable low-code internal-tools builder and a credible open-source Retool alternative for technical European SMB teams; self-hosting controls data residency, but you own operations and the managed cloud's EU region is not publicly documented.
  follow_up_questions:
    - What is ToolJet best for?
    - Is ToolJet self-hostable and how much does it cost?
    - Where does ToolJet Cloud store data?
    - What should European SMBs verify before using ToolJet with personal data?
---

## Short Answer

ToolJet is an open-source, low-code platform for building internal tools: dashboards, admin panels, CRUD interfaces, and workflows that connect to your databases and APIs. Built under the AGPL-3.0 licence by ToolJet Solutions, Inc. (San Francisco), it runs as a self-hosted community edition or as a managed cloud, and it positions itself directly as an open-source alternative to Retool. For a technical European SMB, the appeal is a builder you can run inside your own infrastructure with no per-end-user fee. The catch is that this is developer tooling, not a no-code SaaS: someone needs to own the deployment, the upgrades, and the restore tests, and the audit logging that makes a tool defensible is gated behind the paid tiers.

## Best For

Technical ops and internal-engineering teams that want to assemble internal tools quickly on a platform they control, rather than renting a per-seat proprietary builder. ToolJet earns its place when you can run or contract the hosting, connect it to databases you already operate, and want internal apps without giving every end user a paid license. With roughly 38,000 GitHub stars and funding from Nexus Venture Partners and Microsoft's M12/GitHub fund, it is an established open-source contender rather than a weekend project.

Pricing signal: the self-hosted community edition is free under AGPL-3.0. ToolJet Cloud has a free tier (2 builders, up to 50 end users, 2 apps), then Pro at $79 per builder per month and Team at $199 per builder per month; Enterprise starts at $3,000 per month. Crucially, ToolJet charges per builder, not per end user, so a small team building tools for a large internal audience pays for the few people who edit, not the many who use. The free licence is a control signal, not proof of lower total cost once you count hosting and admin time.

## Avoid If

Teams that need a turnkey, no-code SaaS process app, or that have no one accountable for security updates, access reviews, and restore testing. Unmanaged self-hosting of a tool wired into production databases can create more risk than a well-governed hosted product. ToolJet is also a weaker fit if you need the audit logging from day one, because that sits in the enterprise tier.

Setup burden is medium to high: you connect data sources, configure RBAC, and own the Docker or Kubernetes deployment unless you stay on the cloud. Lock-in is moderate. Apps export and import as portable JSON through the REST API, which is a genuine portability story, but your real business data lives in the databases you connected, so migration planning has to cover those data sources, not just the app definitions.

## Agent Fit

Delegatable actions: an agent can scaffold a new internal app or admin panel from an approved spec and export or import application definitions as JSON via the REST API, useful for promoting a tested app from staging into a workspace. Within an app's own queries, an agent can run read and report queries against connected data sources to assemble review dashboards. Keep credentials scoped to the narrowest data source and prefer read-only connections for anything exploratory.

Human approval trigger: require a person to sign off before an agent runs write or delete queries against production data sources, or changes RBAC and data-source credentials. Those are the actions that turn a helpful builder into a silent operational incident.

Audit and recovery: ToolJet's enterprise audit logs record who did what, when, and from which IP, with a configurable retention window (90 days by default), and apps are versioned. After a bad run, use version history to revert an app, the audit log to trace what changed, and a tested backup of the connected database to recover data, then narrow the agent's permissions before re-enabling. On the free or community edition, audit logs are absent, so you are relying on app versioning and your own database backups alone.

Agent readiness verdict: adequate for build-time delegation and read-oriented automation; limited for autonomous production writes until you are on a tier with audit logs and have tested rollback against your real data sources.

## GDPR And Data Handling

- **Vendor jurisdiction:** ToolJet Solutions, Inc. is a US company headquartered in San Francisco. Treat the managed ToolJet Cloud as a non-EU vendor; the AGPL community edition you self-host is independent of the vendor entity.
- **EU data region:** self-hosting (Docker, Kubernetes, AWS/GCP/Azure) lets you keep the platform and connected data sources in an EU region you choose. ToolJet Cloud does not publicly document an EU data region, and its AI features route prompts and app metadata to third-party LLMs (Anthropic, OpenAI), so confirm region and AI data flows before using it with personal data.
- **DPA:** not published openly; ToolJet's security materials indicate a DPA and data-residency commitments are available, so request one before using the cloud with personal data.
- **Subprocessor list:** no public list was found at review time. Ask for the current list for ToolJet Cloud, including the LLM providers behind any AI features.
- **Most important diligence action:** if data residency matters, self-host in your own EU infrastructure where the docs state no data-source or user data leaves your deployment; if you use the cloud, get the DPA, subprocessor list, EU region, and AI data-handling terms in writing first.

This is not legal advice and does not certify GDPR compliance. SOC 2 Type II and ISO 27001 claims describe ToolJet's diligence; they do not absolve you of confirming where your specific data sits and how it is recovered.

## Alternatives

- [Appsmith](/tools/appsmith/) — the closest open-source peer, another self-hostable low-code internal-tools builder; compare licence terms, audit-log gating, and integration coverage against ToolJet for your stack.
- [Budibase](/tools/budibase/) — another self-hostable low-code builder with its own built-in data layer, worth a look if you want apps that stand on their own data rather than always wiring into external sources.
- A managed proprietary builder such as Retool if you want maturity and vendor support over self-hosting, and can accept per-seat pricing and a non-EU default region.
- See the [scoring methodology](/methodology/) behind these judgments.
