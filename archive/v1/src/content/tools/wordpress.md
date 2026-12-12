---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_wordpress
layout: layouts/article.njk
eyebrow: Tool Profile
title: WordPress
summary: The self-hosted, open-source CMS from WordPress.org, assessed for European SMBs through control, residency, export, recovery, and the plugin-security maintenance burden that comes with running it yourself.
best_for: Teams that want a self-hosted, fully portable publishing platform with a huge plugin and theme ecosystem, and have someone to own updates, backups, and security patching.
avoid_if: You want a low-maintenance managed publishing tool and are unwilling to own the ongoing plugin and security burden that self-hosting brings.
permalink: false
source_ids:
  - source_wordpress_overview_2026_07
seo:
  primary_query: WordPress review
  secondary_queries:
    - WordPress self hosted CMS
    - WordPress open source review
    - WordPress for small business
  search_intent: comparison
  target_question: Is self-hosted WordPress a good CMS for European SMBs?
  direct_answer: >-
    Self-hosted WordPress.org is worth shortlisting for European SMBs that want a portable, open-source publishing platform with a vast plugin and theme ecosystem, and who have someone to own updates, backups, and security patching. It is a weaker fit if you want a low-maintenance managed tool. The catch: the same plugin ecosystem that makes it flexible is also its biggest security-maintenance burden. This profiles the self-hosted WordPress.org software, not the WordPress.com hosted SaaS.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Self-hosted WordPress.org is a GPL-2.0-or-later open-source CMS that powers over 43% of the web, with a built-in REST API, built-in WXR export plus full database access, and an enormous plugin and theme ecosystem. Its main trade-off is the ongoing security-patching burden of that ecosystem, and because you self-host you are your own data controller, so residency and the DPA come from your hosting provider, not from WordPress.
  follow_up_questions:
    - What is self-hosted WordPress best for?
    - Is WordPress.org free and open source?
    - How do you get your data out of WordPress?
    - What should European SMBs verify before running WordPress with personal data?
    - What is the difference between WordPress.org and WordPress.com?
---

## Short Answer

This profile is about the self-hosted, open-source WordPress from WordPress.org, which you install on your own hosting, not the WordPress.com hosted SaaS run by Automattic. Released under the GPL (version 2 or later) and started in 2003, WordPress.org is the most widely deployed CMS on the web, which WordPress.org states powers over 43% of all sites. For a European SMB, the appeal is a publishing platform you can run inside infrastructure you choose, with a huge plugin and theme ecosystem, a modern block editor, and content that is genuinely portable.

The real catch is the flip side of that ecosystem. Every plugin and theme is third-party code with its own update cadence and its own attack surface. European agencies such as ENISA repeatedly flag CMS plugins as a common web-compromise vector, so the maintenance and patching burden is not optional: it is the price of the flexibility.

## Best For

Teams that want a self-hosted, portable publishing platform and have someone accountable for the server: an ops owner or contracted host who will handle core, plugin, and theme updates, monitoring, backups, and security patching. WordPress is strongest when you value control and portability, want a large ecosystem of ready plugins and themes, and are prepared to treat security maintenance as a standing task rather than a one-off setup.

Pricing signal: the WordPress.org software is free and open source under GPL-2.0-or-later, with no per-seat licence. Your spend is hosting, any premium plugins or themes you choose, and admin time. There is no vendor subscription for the core software; costs are what you build around it.

## Avoid If

Teams whose actual need is a low-maintenance, managed publishing tool with a single vendor accountable for uptime, patching, and security. Self-hosted WordPress hands you that responsibility. If nobody will own updates and backups, an unpatched plugin becomes a breach waiting to happen, and a managed CMS or the WordPress.com hosted service would fit better.

Also reconsider if you want a tightly scoped, structured content API out of the box rather than a page-and-post publishing model with plugins bolted on. Setup is approachable, but the ongoing operational load, especially plugin governance, is medium to high and never really stops.

## Agent Fit

Delegatable actions: an agent can create and update posts and pages as drafts through the built-in REST API (returning JSON), and it can reconcile taxonomies, tags, and post metadata or run scheduled content chores via WP-CLI when inputs and destinations are tightly scoped. Authenticate with Application Passwords (in core since WordPress 5.6) over HTTPS, and keep early automation to draft-and-report rather than direct publish or delete.

Human approval trigger: require a person to sign off before publishing or deleting content, before changing user roles or capabilities, and before installing, updating, or removing plugins and themes. Those are the actions where an agent can expose drafts prematurely, cause data loss, or widen the attack surface, so they belong behind an explicit gate.

Audit and recovery: core provides role-based permissions and post revisions for content rollback, but audit logging, OAuth, and fine-grained token scoping depend on plugins you must add and maintain. After a bad run, restore affected content from post revisions or a backup, review activity through your audit-log plugin, and narrow the Application Password scope before re-enabling.

Agent readiness verdict: capable for content operations thanks to a first-class REST API and WP-CLI, but governance and audit maturity depend on the plugins you add, so treat it as adequate once logging and a tested restore are in place, not out of the box.

## GDPR And Data Handling

- **Vendor jurisdiction:** the WordPress.org software is a community-developed open-source project stewarded by the WordPress Foundation, a US 501(c)3 non-profit that holds the WordPress and WordCamp trademarks. The Foundation does not host or process your site data. This is distinct from WordPress.com, the hosted SaaS operated by Automattic.
- **EU data region:** because you self-host, data residency is whatever your hosting provider and server location give you. There is no WordPress backend to configure; choose an EU host and region and document where the database, uploads, and backups physically sit.
- **DPA:** no DPA comes from the WordPress project itself, because it does not process your site data. The applicable data processing agreement is the one your hosting provider offers, so request that DPA from your host before running personal data.
- **Subprocessor list:** there is no WordPress-project subprocessor list for a self-hosted site. The relevant subprocessors are your host's and those of any external services your plugins call; confirm both.
- **Most important diligence action:** pick and vet your EU hosting provider first, and get their DPA, subprocessor list, and data region in writing. Then treat plugin governance as part of GDPR diligence: every plugin that touches personal data or calls an external service is part of your processing chain.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency, jurisdiction, and access control in your hands through your choice of host, but it also makes your team responsible for backups, restore tests, patching, and access reviews.

## Alternatives

- [Strapi](/tools/strapi/) — a self-hostable headless CMS with a structured content API, worth comparing if you want an API-first content backend rather than a page-and-post publishing model.
- [Ghost](/tools/ghost/) — a leaner, self-hostable open-source publishing platform focused on writing and newsletters, with far less plugin surface to maintain.
- [Payload](/tools/payload/) — a code-first, self-hostable headless CMS for teams that want content modelling defined in code alongside their app.
- See the [scoring methodology](/methodology/) behind these judgments.
