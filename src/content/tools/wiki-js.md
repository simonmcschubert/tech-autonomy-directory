---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_wiki_js
layout: layouts/article.njk
eyebrow: Tool Profile
title: Wiki.js
summary: A modern open-source wiki for technical teams that want a self-hosted documentation site with Git sync, granular permissions, and a GraphQL API.
best_for: Technical European SMBs that want a self-hosted internal wiki with Git-backed Markdown, granular permissions, and a real API.
avoid_if: Teams that want a low-admin managed knowledge base, or buyers who need confidence the platform is actively moving forward.
permalink: false
source_ids:
  - source_wiki_js_overview_2026_06
seo:
  primary_query: Wiki.js review
  secondary_queries:
    - Wiki.js knowledge base review
    - Wiki.js self-hosted wiki
    - Wiki.js for small business
  search_intent: comparison
  target_question: Is Wiki.js a good knowledge base tool for European SMBs?
  direct_answer: >-
    Wiki.js suits technical European SMBs that want a self-hosted wiki with Git-synced Markdown, granular permissions, and a GraphQL API for control over where documentation lives. It runs on Node.js with no official managed cloud, so you own hosting and upgrades. The real caveat is momentum - v2 is in maintenance mode while v3 has stalled in alpha since 2022.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Wiki.js is a control-oriented, self-hosted knowledge base with portable Markdown, Git sync, and a GraphQL API, but buyers own hosting and maintenance and should weigh the stalled v3 roadmap before committing.
  follow_up_questions:
    - What is Wiki.js best for?
    - Is Wiki.js open source and self-hostable?
    - Is Wiki.js still actively developed?
    - How portable is Wiki.js content?
    - What should European SMBs verify before using Wiki.js?
---

## Practical Take

Wiki.js is the right call for a technical European SMB that wants a good-looking internal wiki it fully controls, and the wrong call for a team that wants someone else to run it. It is an open-source project under AGPL-3.0, built on Node.js, maintained by the Requarks organization (principal developer Nicolas Giard) as a community effort with no commercial vendor behind it. You host it yourself, so where your documentation lives is your decision. The one thing to weigh before committing: development momentum has stalled, and that should shape how much you build on it.

## Short Answer

Wiki.js wins when a team wants a self-hosted wiki that does not look like one from 1998: clean Markdown editing, page-level permissions, full-text search, and content that syncs to a Git repository so your knowledge base lives as plain files you can version and move. It bites when no one on the team wants to own a Node.js service, a database, backups, and security patches. It is documentation infrastructure for people comfortable running infrastructure, not a managed SaaS knowledge base.

## Best For

Technical SMBs and IT generalists who want an internal wiki with Git-backed Markdown, granular group and page permissions, and enterprise auth (LDAP, SAML, Azure AD). It is most useful when one person can own where the instance is hosted, who has access, how content and the database are backed up, and who reviews risky automated changes.

Pricing signal: the software is free under AGPL-3.0 - no seats, no tiers, no per-page metering. Your real cost is hosting plus operating time. A small VPS or even a Raspberry Pi is enough to run it, so the cash cost is low and the operational cost is real.

## Avoid If

Teams that want a low-admin managed knowledge base, or that want a broader workspace suite with docs, tasks, and chat in one place. There is no official managed cloud (a DigitalOcean Marketplace one-click image exists, but that is still your server to run), so there is no vendor to sign a DPA with or page when something breaks. Avoid it for sensitive content until someone has tested export, full restore, permission boundaries, and the incident path.

Setup burden needs admin ownership: install Node.js and a database (PostgreSQL, MySQL, MariaDB, SQLite, or MS SQL), secure the instance, configure auth, and keep it patched. The non-obvious trade-off is roadmap risk. v2 has been in maintenance mode while v3 has sat in alpha and developer-preview since 2022 with no beta and no committed ETA. The project is still maintained and widely used, but you should plan as if you are adopting v2 for the long run, not waiting on a v3 that may not land soon.

Lock-in is low. Content is Markdown and can be synced to a Git provider, so your pages remain portable plain files; only configuration, accounts, and theming have to be rebuilt on a move.

## Agent Fit

Delegatable actions: through the GraphQL API (available from v2.2, authenticated with admin-generated tokens), an agent can create and update pages from external sources - for example, turn a resolved support ticket into a draft how-to page, or refresh a reference page when an upstream document changes. Keep writes scoped to a constrained set of paths and prefer unpublished or draft pages over direct production publishes.

Human approval trigger: require a human to approve before publishing policy or customer-facing content, changing permission groups, or deleting page trees. That boundary keeps a useful automation from becoming an uncontrolled data-changing agent.

Audit and recovery: after a bad run, review page version history (Wiki.js keeps per-page revisions), the Git sync log if enabled, and permission group changes; restore from a recent database backup if an agent caused bad writes. A bad run should have a named owner and a rollback checklist before the workflow is widened.

Agent readiness verdict: adequate to strong for technical agent use - the GraphQL API can read and write all wiki resources and granular permissions scope what a token can touch - but governance, logging, and recovery depend entirely on how you operate the instance, and there is no native AI assistant inside the product.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no commercial vendor. Wiki.js is a community open-source project maintained by the Requarks organization under AGPL-3.0. If you buy managed hosting or third-party support, that provider becomes the contracting entity to vet.
- **EU data region:** entirely buyer-controlled. Because Wiki.js is self-hosted with no official managed cloud, EU residency is whatever your deployment chooses.
- **DPA:** not found, and not applicable to the project itself - self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with any hosting provider.
- **Most important diligence action:** decide and document the hosting model, database backup location, an export and full-restore test, and who owns security patching before you put personal data into the wiki.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller and processor, so backups, patching, and access reviews are your responsibility.

## Alternatives

- BookStack — a simpler self-hosted wiki if you want less configuration and a more opinionated structure.
- Confluence — a managed option if you would rather not run infrastructure and want a broad Atlassian ecosystem.
- Nuclino — a lightweight managed knowledge base for teams that want fast adoption over self-hosting control.
- See the [scoring methodology](/methodology/) behind these judgments.
