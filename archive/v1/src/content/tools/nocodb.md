---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_nocodb
layout: layouts/article.njk
eyebrow: Tool Profile
title: NocoDB
summary: An Airtable-style database UI on top of SQL that you can self-host for free or run as a managed cloud, now under a fair-code licence rather than full open source.
best_for: Small European teams that want a spreadsheet-style interface over their own SQL database, run on infrastructure they control, with a REST API and webhooks for automation.
avoid_if: Teams that need mature enterprise data governance now, or that assumed NocoDB is still AGPL open source after its January 2026 relicense.
permalink: false
source_ids:
  - source_nocodb_overview_2026_06
seo:
  primary_query: NocoDB review
  secondary_queries:
    - NocoDB open source review
    - NocoDB for small business
    - NocoDB self hosted
  search_intent: comparison
  target_question: Is NocoDB a good internal-tools database for European SMBs?
  direct_answer: >-
    NocoDB is worth shortlisting for European SMBs that want an Airtable-style
    interface over their own SQL database, self-hosted for free or run as a
    managed cloud, with a REST API, webhooks, and an MCP server for automation.
    The real catch is the January 2026 relicense from AGPL to the fair-code
    Sustainable Use License, plus a US vendor with no public DPA or EU data
    region for the cloud.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    NocoDB is a self-hostable, Airtable-style database UI with a strong REST API,
    webhooks, and an official MCP server, but it relicensed from AGPL to the
    non-OSI Sustainable Use License in early 2026, and the managed cloud is a US
    vendor with no public DPA or documented EU data region.
  follow_up_questions:
    - What is NocoDB best for?
    - Is NocoDB still open source after the 2026 licence change?
    - Where does NocoDB Cloud store data?
    - What should European SMBs verify before using NocoDB with personal data?
---

## Short Answer

NocoDB puts an Airtable-style grid, form, and gallery interface on top of a SQL database, either its own metadata store or an external Postgres or MySQL you connect. For a European SMB it is an attractive way to give non-technical staff a spreadsheet-like view of real operational data while keeping the database on infrastructure you control. With roughly 64,000 GitHub stars and a $10.5M seed behind it, it is one of the better-known Airtable alternatives.

The real catch is the licence. From version 0.301.0, around January 2026, NocoDB moved off AGPL-3.0 to the fair-code "Sustainable Use License," which is not OSI-approved and restricts reselling NocoDB as a competing hosted service. The Community edition is still free to self-host, but "open source" is no longer an accurate description, and that changes how you should reason about long-term control.

## Best For

Small European teams that want a friendly interface over their own SQL data: an internal CRM, an inventory or asset table, a content calendar, or an ops tracker that staff can edit like a spreadsheet but that lives in a database you own. The ability to connect an existing external Postgres or MySQL (on the Business tier and up) is the differentiator over closed Airtable-style SaaS, because the data of record stays in your database.

Pricing signal: the self-hosted Community edition is free with unlimited records, storage, and seats. NocoDB Cloud has a free tier (3 editors, 1,000 records, 1 GB), then Plus at $12 per seat per month billed annually (or a flat $108 per month for unlimited editors), Business at $24, and Scale at $45 per seat where audit logs and row-level security appear. The free licence is a control signal, not a total-cost verdict once you count hosting and admin time.

## Avoid If

Teams that need mature, built-in enterprise data governance today. Audit logs, row-level security, and team hierarchy sit on the Scale plan or self-hosted equivalents, not the entry tiers, so on Free or Plus your governance story is thin. Also avoid NocoDB if your procurement or stack assumed it was permanently AGPL open source: the fair-code relicense means you should read the Sustainable Use License against your intended use before standardising on it.

Setup burden is medium to high for self-hosting. You own the container, the metadata database, upgrades, backups, restore tests, and security patching. Lock-in is moderate: table data exports cleanly to CSV, Excel, and JSON, but schema, automations, dashboards, and external-DB wiring do not all move as one portable bundle, so test a full base migration before you depend on it.

## Agent Fit

Delegatable actions: an agent can create and update records in scoped tables through the REST API or the official MCP server (shipped in the 2025.09 release, usable from tools like Claude Desktop), and it can run bulk field updates or build review queues against a single base. Webhooks let it react to record, field, and view changes. Keep agent credentials limited to one base with a constrained role rather than workspace-wide write access.

Human approval trigger: require a person to sign off before bulk-updating or deleting production records, changing a table's schema, or altering an external-database connection. A schema or connection change can silently break every downstream view and automation, so that is the boundary worth enforcing hard.

Audit and recovery: on Scale and Enterprise, audit logs record who changed what; on lower tiers you are leaning on application history, your own SQL backups, and recent CSV/JSON exports. After a questionable agent run, identify changed records via the API, restore the affected base or rows from a tested backup, then narrow the API token's scope before re-enabling the workflow.

Agent readiness verdict: adequate for scoped data operations thanks to a real API, webhooks, and native MCP, but limited for unsupervised production work until you are on a tier with audit logs and you have proven a restore. The MCP server is a genuine action surface, not just a chat feature, but treat it as power that needs guardrails.

## GDPR And Data Handling

- **Vendor jurisdiction:** NocoDB Cloud is operated by NocoDB, Inc., a US company incorporated in Delaware (registered in Wilmington, DE); its Terms of Service are governed by California law with mandatory arbitration. Treat the managed cloud as a non-EU vendor.
- **EU data region:** self-hosting the Community or paid editions lets you keep data in EU infrastructure you choose. NocoDB Cloud does not publicly document an EU data region, so confirm placement in writing before storing personal data there.
- **DPA:** no standalone public Data Processing Agreement was found; the privacy policy says Standard Contractual Clauses are available on request via support@nocodb.com. Get the DPA and SCCs before using the cloud with personal data.
- **Subprocessor list:** not published. Ask for the current managed-cloud subprocessor list, including the underlying hosting provider and region.
- **Most important diligence action:** if residency matters, self-host in your own EU infrastructure; if you use NocoDB Cloud, obtain the DPA, SCCs, subprocessor list, and data region in writing first, and read the Sustainable Use License against your use case.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Baserow](/tools/baserow/) — an MIT-licensed, still-fully-open-source Airtable alternative with EU (German) hosting available, if the licence change and US cloud jurisdiction are dealbreakers.
- [AppFlowy](/tools/appflowy/) — a local-first, self-hostable workspace if you want notes, docs, and lightweight databases together rather than a SQL-backed table UI.
- Airtable — the polished proprietary incumbent if managed reliability and ecosystem matter more than self-hosting and owning the database.
- See the [scoring methodology](/methodology/) behind these judgments.
