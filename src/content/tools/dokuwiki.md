---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_dokuwiki
layout: layouts/article.njk
eyebrow: Tool Profile
title: DokuWiki
summary: A flat-file open-source wiki with no database, assessed through control, privacy, recovery, and agent-governance trade-offs for European SMBs.
best_for: Small teams that want a low-maintenance, self-hosted documentation wiki with no database to run.
avoid_if: Teams that want a modern, real-time collaborative workspace with a polished editing experience.
permalink: false
source_ids:
  - source_dokuwiki_overview_2026_06
seo:
  primary_query: DokuWiki review
  secondary_queries:
    - DokuWiki open source review
    - DokuWiki for small business
    - DokuWiki self hosted
  search_intent: comparison
  target_question: Is DokuWiki a good knowledge base tool for European SMBs?
  direct_answer: >-
    DokuWiki suits European SMBs that want a low-maintenance, self-hosted documentation wiki with no database to run. It is a German-origin community project under GPL-2.0, created by Andreas Gohr in 2004, that stores pages as plain text files, so data residency and backups are your choice. It is a poor fit for teams wanting a modern, real-time collaborative editor.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    DokuWiki is a rock-solid, low-operations flat-file wiki with no database and unusually portable plain-text storage, but the editing experience is dated and you own hosting, backups, and patching.
  follow_up_questions:
    - What is DokuWiki best for?
    - Is DokuWiki self-hostable and good for European SMBs?
    - How portable is DokuWiki data?
    - What should a buyer verify before using DokuWiki with personal data?
---

## Practical Take

DokuWiki is the right call for a European SMB that wants a documentation wiki it can stand up, forget about, and still trust in five years. It stores every page as a plain text file on disk, with no database to install, tune, or back up separately. That single design choice is why it is one of the lowest-maintenance self-hosted tools you can pick. It is a [GPL-2.0](https://github.com/dokuwiki/dokuwiki) community project, started by Andreas Gohr in Germany in 2004, with no vendor cloud — so where the data lives is entirely your decision.

## Short Answer

DokuWiki wins when the job is durable internal documentation: handbooks, runbooks, procedures, and reference pages that need to outlive the tool fad of the year. It bites when people expect a real-time collaborative editor, block-based pages, or a polished modern UI — the interface looks its age and concurrent editing is basic. Its strength is the boring kind that matters operationally: no database, plain-text files, built-in per-page version history, and roughly 1,000 community plugins to extend it without a platform team.

## Best For

Small teams and IT generalists who want a self-hosted knowledge base with the lowest possible running cost. It is most useful when one person can run a small PHP server, keep it patched, and copy the data folder somewhere safe on a schedule. Because there is no database, "install" is essentially unzipping files, and "backup" is copying a folder — a genuinely light operational footprint.

Pricing signal: the software is free under GPL-2.0. There are no seats, tiers, or per-user metering. Your only real cost is a small amount of hosting plus the admin time to patch and back it up, which makes it one of the cheaper credible documentation options for a budget-conscious team.

## Avoid If

Teams that want the editing experience of Notion or Confluence — visual blocks, real-time co-editing, rich embeds, and a modern look. DokuWiki's markup-driven editor and dated UI are a hard sell to non-technical staff who expect a contemporary workspace. Also avoid it when nobody will own security updates and restore testing; an unpatched, unmonitored self-hosted wiki is a liability, not control.

Setup burden is modest but needs an owner: a PHP-capable web server, file permissions set correctly, and access control configured. Lock-in is about as low as it gets — pages are UTF-8 text files, so migrating off DokuWiki is mostly a matter of reading files you already own, not extracting data from a proprietary store.

## Agent Fit

Delegatable actions: an agent can create or update reference pages from approved source notes through the JSON-RPC remote API (the API was overhauled in the 2024 "Kaos" release), and it can flag stale or orphaned pages for human review. Scope the credentials to a single namespace and prefer drafts over direct publishing to public namespaces.

Human approval trigger: require approval before an agent edits ACL-protected namespaces, deletes pages, or changes access-control rules. Those actions change who can see what, which is the one place a silent agent mistake turns into an exposure incident.

Audit and recovery: DokuWiki keeps a per-page revision history, so after a bad run an operator can diff and revert individual pages from the built-in history, and restore the whole wiki by copying back the data folder from a recent backup. Tighten the API account's namespace and permissions before re-enabling the workflow.

Agent readiness verdict: adequate but narrow — the JSON-RPC API gives a stable read/write surface and revision history makes edits reversible, but there are no webhooks, no OAuth, and no native AI features, so events and governance are things you build around it.

## GDPR And Data Handling

- **Vendor jurisdiction:** a German-origin community open-source project led by Andreas Gohr, not a commercial vendor. There is no company to contract with; if you buy managed hosting or paid support, that provider is the entity to vet.
- **EU data region:** entirely buyer-controlled. DokuWiki has no official cloud, so EU residency is whatever your hosting choice provides — including an EU-only server you run yourself.
- **DPA:** not found, and not applicable to the project itself, because self-hosting makes you the data controller and there is no upstream processor. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason — the project operates no cloud subprocessors. Confirm subprocessors with any host or support vendor.
- **Most important diligence action:** decide and document the hosting location, who patches the server, where backups live, and how a restore is tested before you put personal data into pages.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller, so patching, access reviews, and tested backups are your responsibility.

## Alternatives

- Consider a managed SaaS knowledge base when admin capacity, not licensing cost, is the real bottleneck and you want vendor-managed compliance paperwork.
- Consider a database-backed self-hosted wiki when you need richer structured content and real-time collaboration, accepting more operational surface in exchange.
- See the [scoring methodology](/methodology/) behind these judgments.
