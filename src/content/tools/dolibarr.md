---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_dolibarr
layout: layouts/article.njk
eyebrow: Tool Profile
title: Dolibarr
summary: A lightweight, French-origin open-source ERP and CRM whose CRM is one module in a wider business suite — simpler than Odoo or ERPNext, free to self-host, with a usable REST API and bundled webhooks if you own the operations.
best_for: Small European teams that want CRM, invoicing, and basic operations in one self-hosted French-origin suite and can own hosting and backups.
avoid_if: You want a focused, low-admin sales CRM with native AI features and no appetite for self-hosting or module configuration.
permalink: false
source_ids:
  - source_dolibarr_overview_2026_06
seo:
  primary_query: Dolibarr CRM for small business
  secondary_queries:
    - Dolibarr open source CRM review
    - Dolibarr self hosted ERP
    - is Dolibarr GDPR friendly
  search_intent: comparison
  target_question: Is Dolibarr a good CRM for European SMBs?
  direct_answer: >-
    Dolibarr is a good fit for small European teams that want CRM living next to
    invoicing and operations in one lightweight, French-origin, self-hosted
    suite. Its CRM is one module, so it is simpler than Odoo or ERPNext but less
    polished than a dedicated sales CRM. The license is free; the real cost is
    running it. The French project origin is a genuine jurisdiction plus.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Dolibarr is a free, French-origin open-source ERP and CRM. The CRM is one
    module among many, simpler than Odoo or ERPNext, with a REST API and bundled
    webhooks. It suits small teams that can own self-hosting; DoliCloud offers
    EU-hosted SaaS but publishes no DPA or subprocessor list.
  follow_up_questions:
    - Is Dolibarr free to use?
    - Is Dolibarr a better CRM choice than Odoo or ERPNext?
    - Can Dolibarr keep data in the EU?
    - How hard is it to export data out of Dolibarr?
---

## Short Answer

Dolibarr is a French-origin open-source ERP and CRM, first released in 2003 and now maintained by a large international community plus a French association. Its CRM is one module inside a broader suite that also covers invoicing, orders, stock, and accounting. That framing matters: pick Dolibarr when you want sales records sitting next to the rest of the business, not when you want a standalone pipeline tool.

Compared with [Odoo Community](/tools/odoo-community/) or [ERPNext](/tools/erpnext/), Dolibarr is the lighter option. It is faster to stand up, easier for a generalist to administer, and less ambitious. The cost of that simplicity is a plainer interface and fewer deep workflows.

## Best For

Small European teams that want CRM, quotes, invoicing, and light operations in one self-hosted PHP/MySQL suite, and have someone who can own the server. It is most attractive when a dedicated CRM feels too narrow but a full Odoo or ERPNext build feels like too much.

Pricing signal: self-hosting is free under GPL-3.0. The real spend is operations — hosting, upgrades, backups, and admin time. If you would rather not run it, the official DoliCloud SaaS is per enabled user (around €14/user/month on its pricing page), billed whether someone logs in or not, with optional DoliStore modules typically €15-€300+ each. That per-enabled-user model can sting if you provision accounts loosely.

## Avoid If

You want a focused sales CRM with fast adoption, polished UX, and native AI features. Dolibarr's CRM is functional, not slick, and "agent readiness" here means a usable API, not a built-in assistant. Avoid self-hosting it for personal data until someone clearly owns patching, access reviews, and tested restores — unmanaged self-hosting is riskier than a well-run hosted tool.

Setup burden is moderate: a generalist can install it, but configuring modules, permissions, and accounting correctly takes real time. Lock-in is moderate. Data exports via REST API and a bundled CSV import/export module, but custom modules, numbering rules, and accounting setup do not move to another system automatically.

## Agent Fit

Delegatable actions: an agent can create or update third-party (contact/company) records from approved enrichment data, and draft quotes or proposals from a template for a human to review, writing through Dolibarr's REST API with a scoped API key. The bundled Webhook module can also fire a JSON payload to an external workflow on triggered events, so an agent can react to a new lead or invoice without polling.

Human approval trigger: require a human before merging or deleting third parties, validating an invoice, or sending anything to a customer. In a suite where CRM shares a database with accounting and stock, a careless write can ripple into finance, so keep those steps gated.

Audit and recovery: after a bad run, check the record event/log history and the changed objects, then restore from a tested database backup (DoliCloud takes daily backups; self-hosters must own their own). Narrow the API key's permissions before re-enabling the workflow.

Agent readiness verdict: adequate to strong on the action surface — the REST API covers full CRUD with a Swagger explorer and webhooks ship in the box — but permissions and audit logging are coarser than a mature SaaS, so governance discipline carries the weight.

## GDPR And Data Handling

- **Vendor jurisdiction:** French-origin project, with the Dolibarr association founded in France (EU) in 2009 — a genuine plus for buyers who weight vendor jurisdiction.
- **EU data region:** self-hosting lets you keep data in EU infrastructure you control; DoliCloud states it hosts in Europe but does not name a specific region on its public pages — confirm in writing.
- **DPA:** not found on DoliCloud's public pages; request one from any hosting or support provider before processing personal data.
- **Subprocessor list:** not found publicly; ask your provider directly.
- **Most important diligence action:** decide hosting first. If you self-host, you are the controller and processor for the infrastructure, so backups, patching, and access reviews are yours. If you use DoliCloud or a partner, get the DPA, subprocessor list, and EU region commitment in writing.

This is not legal advice and does not certify GDPR compliance. The French origin helps the jurisdiction question, but the deployment decision is what actually determines where data lives and who is accountable.

## Alternatives

- [Odoo Community](/tools/odoo-community/) or [ERPNext](/tools/erpnext/) — when you want a deeper, more capable self-hosted ERP and can fund the heavier implementation.
- [Pipedrive](/tools/pipedrive/) — when you actually want a focused, low-admin sales CRM rather than a business suite.
- See the [CRM category guide](/categories/crm/) and the [scoring methodology](/methodology/) for the wider European SMB shortlist.
