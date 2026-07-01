---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_ghost
layout: layouts/article.njk
eyebrow: Tool Profile
title: Ghost
summary: An MIT-licensed publishing platform with built-in newsletters and paid memberships, stewarded by a non-profit foundation, assessed for European SMBs through control, residency, export, recovery, and agent-governance trade-offs.
best_for: Teams whose core need is professional publishing with built-in newsletters and paid memberships, wanting either an MIT-licensed self-hosted install they control or a low-friction managed service with a public DPA and EU data storage.
avoid_if: Teams that need a general-purpose CMS with a large plugin marketplace and complex structured content types rather than a focused publishing and subscription platform.
permalink: false
source_ids:
  - source_ghost_overview_2026_07
seo:
  primary_query: Ghost review
  secondary_queries:
    - Ghost CMS self hosted review
    - Ghost newsletter membership platform
    - Ghost open source publishing for small business
  search_intent: comparison
  target_question: Is Ghost a good CMS and publishing platform for European SMBs?
  direct_answer: >-
    Ghost is worth shortlisting for European SMBs whose core need is professional publishing with built-in newsletters and paid memberships. It is MIT-licensed and self-hostable, or you can use Ghost(Pro) managed hosting, which publishes a DPA and stores data in the EU. It is a weaker fit if you need a general-purpose CMS with a large plugin marketplace or complex structured content types. The core is free; managed plans start around $18/month billed yearly.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Ghost is an MIT-licensed, self-hostable publishing platform with built-in newsletters and paid memberships, stewarded by the non-profit Ghost Foundation (Singapore). It offers strong JSON/CSV export and RESTful Admin and Content APIs, and Ghost(Pro) managed hosting publishes a DPA and stores data in the EU, though no public subprocessor list was found.
  follow_up_questions:
    - What is Ghost best for?
    - Is Ghost self-hostable and free?
    - How do you get your data out of Ghost?
    - What should European SMBs verify before using Ghost(Pro) with personal data?
---

## Short Answer

Ghost is a focused publishing platform: a content management system built around posts, newsletters, and paid memberships, rather than a general-purpose CMS. Its core has been MIT-licensed since 2013 and is stewarded by the non-profit Ghost Foundation, whose constitution says the organisation cannot be bought or sold. For a European SMB, the appeal is a modern editor, native email newsletters, and built-in subscriptions in one tool you can either self-host on your own infrastructure or run on the managed Ghost(Pro) service.

The trade-off is scope. Ghost does publishing, membership, and newsletters very well, but it is deliberately not a plugin-heavy, do-everything CMS with complex custom content types. If your job is genuinely publishing plus subscriptions, that focus is a strength; if you need a general-purpose site builder with a large marketplace, it is a limitation.

## Best For

Teams whose centre of gravity is publishing: a company blog, a media site, or a paid newsletter and membership business. Ghost is strongest when you want a clean editor, email newsletters, and subscription billing without stitching together three products, and when you value either self-hosted control or a low-maintenance managed option.

Pricing signal: the MIT-licensed Community core is free to self-host. Ghost(Pro) managed hosting is a subscription with disclosed tiers, starting around $18/month for Starter (billed yearly), then Publisher (about $29/month), Business (about $199/month), and a Custom tier. The licence cost for self-hosting is zero; the real spend there is hosting, email sending, and admin time. No public non-profit or charity discount for Ghost(Pro) was found; confirm any bespoke pricing with Ghost.

## Avoid If

Teams whose actual need is a general-purpose CMS with a large plugin ecosystem, complex structured content models, or a full site builder. Ghost is intentionally narrow; if you need arbitrary content types, a marketplace of extensions, or a headless CMS with deep field modelling, WordPress, Strapi, or Payload will fit the shape of the work better.

Setup burden depends on the path. Ghost(Pro) is low effort. Self-hosting is medium and ongoing: you own a Node.js runtime, a MySQL database, mail configuration, upgrades, and backups. Lock-in risk is genuinely low thanks to MIT licensing and good exports, but media assets export separately from the JSON, so treat a full export/import as a task to verify rather than assume.

## Agent Fit

Delegatable actions: an agent can draft and schedule posts and manage tags through the Admin API (with a scoped API key and, ideally, a staging site), and it can react to publishing events by firing native webhooks or the official Zapier integration to trigger downstream tasks such as social posts or a static rebuild. Content comes back as clean, consistent JSON, which makes read-and-report and staged drafting reliable. Community Model Context Protocol (MCP) servers exist for LLM-driven post and member management, but they are third-party, not an official Ghost feature.

Human approval trigger: require a person to sign off before publishing to a live audience, before sending a newsletter to members, and before any bulk member change or deletion. Those actions reach real subscribers and personal data, so they belong behind an explicit gate rather than a fully autonomous agent.

Audit and recovery: Ghost has staff roles for partial permission granularity and some activity visibility, but no end-user OAuth and no strong native audit trail, so log agent actions on your side. For recovery, rely on the JSON/CSV exports and, if self-hosting, database and content-directory backups; after a bad run, restore from a recent export or database backup, then narrow the API key's scope before re-enabling automation.

Agent readiness verdict: strong for publishing automation because the Admin and Content APIs, webhooks, and Zapier are well-documented, but keep member-facing and destructive actions behind human approval and do your own action logging.

## GDPR And Data Handling

- **Vendor jurisdiction:** Ghost is stewarded by the Ghost Foundation, a non-profit headquartered in Singapore, and the software is MIT-licensed. If you self-host, you are your own data controller. Ghost(Pro) is operated by the same non-EU organisation. For Ghost(Pro), Ghost states it acts as both processor (for content and members you upload) and controller (for your account data).
- **EU data region:** for Ghost(Pro), Ghost states all data is stored in the EU, though EU-origin personal data may be processed outside the EU for support and maintenance. Self-hosting lets you keep data in EU infrastructure you control. Confirm the current region statement in writing for your plan.
- **DPA:** a DPA is published at ghost.org/dpa and, per Ghost, is accepted automatically through its terms of service; review it before using Ghost(Pro) with member personal data.
- **Subprocessor list:** no dedicated public subprocessor list was found. Ask Ghost for the current list (hosting, email delivery, payments) before relying on the managed service with personal data.
- **Most important diligence action:** decide self-host versus Ghost(Pro) first. If residency and control matter most, self-host in your own EU infrastructure and document where the database and backups sit; if you use Ghost(Pro), read the DPA, request the subprocessor list, and confirm the EU data-storage statement in writing.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, restore tests, patching, and access reviews.

## Alternatives

- [WordPress](/tools/wordpress/) — the general-purpose, plugin-rich CMS to compare against when you need a broad marketplace and complex content types rather than focused publishing plus memberships.
- [Strapi](/tools/strapi/) — a self-hostable headless CMS for teams that want to model arbitrary structured content and serve it to any front end via API.
- [Payload](/tools/payload/) — a developer-oriented, code-first headless CMS worth comparing if custom content modelling and TypeScript integration matter more than built-in newsletters.
- See the [scoring methodology](/methodology/) behind these judgments.
