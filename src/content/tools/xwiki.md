---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_xwiki
layout: layouts/article.njk
eyebrow: Tool Profile
title: XWiki
summary: A mature, French-built open-source structured wiki that works as a Confluence alternative for teams wanting an EU vendor, EU-hosted cloud, or full self-hosting control.
best_for: Teams that need a structured, permission-aware knowledge base they can self-host or run on an EU-hosted managed cloud, and that can own the admin work.
avoid_if: Small teams that just want a fast, lightweight docs tool with near-zero setup and maintenance.
permalink: false
source_ids:
  - source_xwiki_overview_2026_06
seo:
  primary_query: XWiki review
  secondary_queries:
    - XWiki Confluence alternative
    - XWiki for small business
    - XWiki self hosted
  search_intent: comparison
  target_question: Is XWiki a good knowledge base tool for European SMBs?
  direct_answer: >-
    XWiki is a strong knowledge base choice for European SMBs that want a structured, permission-aware wiki from an EU vendor. XWiki SAS is French, the managed cloud is hosted in France on OVHcloud, and the self-hosted core is free under LGPL-2.1. The cost is complexity: it is a powerful application platform that needs real admin ownership, so avoid it if you only want lightweight docs.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    XWiki is a French-built open-source structured wiki and a credible Confluence alternative. EU-hosted managed cloud or free self-hosting both keep data in the EU, but the platform is complex enough to need a clear admin owner.
  follow_up_questions:
    - What is XWiki best for compared with a lightweight docs tool?
    - Is XWiki self-hostable and where is the managed cloud hosted?
    - What should a European buyer verify before using XWiki with personal data?
---

## Short Answer

XWiki is a strong fit for European SMBs that want a structured knowledge base with permissions, page hierarchies, and the option to extend it into a small internal application, rather than a flat note tool. It is a credible Confluence alternative, and its European posture is a genuine plus: XWiki SAS is a French company (Paris, with an office in Iași, Romania), the managed XWiki Cloud is hosted in France on OVHcloud, and the self-hosted core is free under LGPL-2.1-or-later.

The trade-off is power versus complexity. XWiki is closer to an application platform than a quick wiki, so the real question for a small team is whether someone will own the configuration, upgrades, permissions, and backups. Control here is only worth it if that ownership is real.

## Best For

Teams that need structured knowledge with real permission boundaries, nested spaces, and the ability to build forms, dashboards, or lightweight apps on top of the wiki. It suits a European SMB that wants an EU vendor and EU data residency without giving up the option to self-host later.

Pricing signal: the Community edition is free, self-hosted, and unsupported. The managed XWiki Cloud and on-premise support are sold per user with tiered support, with entry pricing roughly in the low single euros per user per month and a free trial; exact tiers depend on team size and contract length. Treat the free self-hosted licence as a control signal, not automatic savings, because the real cost is hosting, upgrades, monitoring, backups, and admin time.

## Avoid If

Small teams that just want a fast, lightweight documentation tool will find XWiki heavier than they need. Also avoid self-hosting when nobody is clearly accountable for security updates, access reviews, and restore testing, because an unmanaged self-hosted wiki can carry more risk than a well-governed hosted tool. In that case, use the managed cloud or a simpler product.

Setup burden runs medium to high. Lock-in is moderate: XAR export packages content and configuration and page history is versioned, but migrating custom scripts, plugins, and macros to a different platform is real work.

## Agent Fit

Delegatable actions: an agent can draft pages from approved notes and create or update content through the REST API, and it can flag stale or duplicate articles for review. The REST API supports full create, read, update, and delete operations over HTTP with scoped API tokens, so actions can be narrowed to specific spaces and revoked independently. Keep early automation writing to a draft or staging space rather than directly into published spaces.

Human approval trigger: require approval before publishing to public or customer-facing spaces, changing permissions, or deleting pages and spaces. That boundary keeps XWiki useful for acceleration without letting an agent cause a silent loss of knowledge.

Audit and recovery: after a bad run, check page history (every page is versioned), the list of recently changed pages, permission changes, and backup state. Roll back individual pages from their history, restore a space from a tested backup if needed, then tighten the agent's token scope before re-enabling the workflow.

Agent readiness verdict: the action surface is strong for a knowledge base. The full REST API, scoped tokens, granular permissions, and built-in version rollback give an operator clear delegation, approval, and recovery levers; native AI features are not the point here.

## GDPR And Data Handling

- **Vendor jurisdiction:** XWiki SAS is a French company headquartered in Paris, with an additional office in Iași, Romania. This is a genuine EU-jurisdiction vendor.
- **EU data region:** available. The managed XWiki Cloud is hosted in France on OVHcloud, with encrypted backup redundancy on Scaleway (also France). Self-hosting lets you place data on any EU infrastructure you control.
- **DPA:** no public Data Processing Agreement was found at review time. The vendor describes GDPR-aligned hosting and holds ISO 27001 certification for its cloud and support services, but request the DPA in writing before signing for the managed cloud.
- **Subprocessor list:** public. XWiki names OVH (hosting) and Scaleway (encrypted backup and cold storage) as its cloud subprocessors, both in France.
- **Most important diligence action:** if you use the managed cloud, get the DPA and confirm the data region in writing; if you self-host, document where data lives and confirm your own backup and restore procedure works.

This is not legal advice and does not certify GDPR compliance. The EU vendor and EU hosting reduce transfer questions, but self-hosting makes you the controller and processor for your deployment, so backups, patching, and access reviews become your responsibility.

## Alternatives

- Consider a managed SaaS knowledge base when admin capacity, not data control, is the real constraint.
- Consider a simpler self-hosted docs tool when XWiki adds more platform surface than the workflow needs.
- See the [scoring methodology](/methodology/) behind these judgments.
