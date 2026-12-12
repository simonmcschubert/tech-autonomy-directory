---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_joplin_server
layout: layouts/article.njk
eyebrow: Tool Profile
title: Joplin Server
summary: The self-hostable sync backend for the open-source Joplin notes app, assessed for European SMBs through control, end-to-end encryption, portability, and agent-governance trade-offs.
best_for: Privacy-focused individuals and small teams that want end-to-end encrypted notes synced through infrastructure they control or a France-hosted managed plan.
avoid_if: Teams that need a structured, multi-author team wiki with approvals, server-side automation, or commercial self-hosting without a paid Business licence.
permalink: false
source_ids:
  - source_joplin_server_overview_2026_06
seo:
  primary_query: Joplin self-hosted knowledge base review
  secondary_queries:
    - Joplin Server self hosted
    - Joplin Cloud GDPR Europe
    - Joplin end-to-end encrypted notes
  search_intent: comparison
  target_question: Is Joplin (self-hosted) a good knowledge base tool for European SMBs?
  direct_answer: >-
    Joplin is a strong fit for European SMBs that want private, end-to-end encrypted notes synced through infrastructure they control or the France-hosted Joplin Cloud. It suits personal and small-team notes, not a structured team wiki. The catch: the self-hosted Server is proprietary and personal-use only, so commercial self-hosting needs a paid Joplin Server Business licence.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Joplin gives European SMBs end-to-end encrypted notes and open Markdown portability, hosted either on your own EU server or on Joplin Cloud in France; commercial self-hosting needs a paid Business licence, and encryption limits server-side automation.
  follow_up_questions:
    - Is self-hosted Joplin Server free for business use?
    - Where is Joplin Cloud data hosted for GDPR purposes?
    - What can an agent safely do with Joplin notes?
    - How portable is data out of Joplin?
---

## Short Answer

Joplin is the open-source, privacy-focused note-taking app; Joplin Server is the self-hostable backend that syncs those notes between devices, and Joplin Cloud is the managed version of that backend. For a European SMB, the appeal is concrete: end-to-end encryption means the sync server never sees your content in plaintext, and your data can live entirely on EU infrastructure you control or on Joplin Cloud, which states its data and servers are in France (Paris).

The trade-off most reviews miss is licensing. The Joplin desktop and mobile apps are open source (AGPL-3.0-or-later), but the Server component is published under a proprietary "Joplin Server Personal Use License" that permits non-commercial use only. A company running its own Joplin Server needs a paid Joplin Server Business agreement, or it should use Joplin Cloud. The "free self-hosted" assumption only holds for personal use.

## Best For

Privacy-focused individuals and small teams whose main job is capturing, organising, and syncing notes, where end-to-end encryption is a real requirement rather than a nice-to-have. It is strongest when one or two people own a knowledge base, you want notes in plain Markdown you can read without the app, and you would rather keep data on your own EU server or a France-hosted plan than a US cloud.

Pricing signal: the apps are free. Joplin Cloud is a flat per-account subscription — Basic at €2.99/month, Pro at €5.99/month, and Pro 100 GB at €9.99/month, with a Teams plan at €7.99/user/month (minimum two users). Self-hosting the Server is free for personal use only; commercial self-hosting is the quote-based Joplin Server Business tier. This is affordable software where the real cost is either the subscription or the operations time you spend running the Server yourself.

## Avoid If

You need a structured team wiki with page hierarchies, granular roles, approval workflows, and rich collaborative editing. Joplin is a notes tool with sharing, not a Confluence-style knowledge platform, and end-to-end encryption deliberately limits what any server-side feature can do with your content.

Also avoid self-hosting if no one owns updates, backups, restore tests, and the Docker deployment — the Server runs in Docker with PostgreSQL, which is straightforward but not zero-maintenance. And do not self-host commercially on the free licence; that route needs the paid Business agreement. Lock-in risk is low because notes export to Markdown and the JEX archive, so leaving is mostly a copy, not a migration.

## Agent Fit

Delegatable actions: an agent working through a Joplin client or the local data API can draft new notes from approved inputs, apply tags, and surface stale or duplicate notes for review. Keep these scoped to a single notebook and prefer draft notes over edits to existing records.

Human approval trigger: require a person to approve before deleting notes or notebooks, before sharing or publishing a note externally, and before bulk tag or move operations. Deletions and shares are the actions with real blast radius here.

Audit and recovery: Joplin keeps a note revision history, so after a bad run an operator should check recent revisions, restore affected notes from history or from a synced/exported backup, and re-export a JEX archive as a clean restore point before widening permissions.

Agent readiness verdict: limited. End-to-end encryption means the sync server cannot act on content, so useful automation lives at the client/local-data layer with no hosted webhooks or managed API — adequate for personal scripting, weak for governed multi-user automation.

## GDPR And Data Handling

- **Vendor jurisdiction:** European. Joplin is developed by Laurent Cozic, and Joplin Cloud states its data and infrastructure are located in France (Paris). No separate formal company entity is named publicly, so confirm the contracting party before signing a business plan.
- **EU data region:** available. Self-hosting lets you keep all data on EU infrastructure you choose; Joplin Cloud is hosted in France.
- **DPA:** not found publicly at review time. Request a Data Processing Agreement from Joplin before putting customer personal data into Joplin Cloud or a Teams/Business plan.
- **Subprocessor list:** not found publicly. Payments are handled by Stripe per the privacy policy; ask for the full current subprocessor list for Joplin Cloud.
- **Most important diligence action:** decide self-host versus Joplin Cloud, enable end-to-end encryption either way, and — for the managed plans — get the DPA and subprocessor list in writing before storing personal data.

This is not legal advice and does not certify GDPR compliance. End-to-end encryption strengthens your privacy posture because the server holds only ciphertext, but if you self-host you become the controller and processor for hosting, so backups, patching, and access reviews are yours to run.

## Alternatives

- For commercial self-hosting without a per-account licence, an AGPL or MIT note/wiki tool may fit better than the proprietary Joplin Server licence.
- Consider Joplin Cloud over self-hosting when admin capacity is the real constraint and France-region hosting is acceptable.
- See the [scoring methodology](/methodology/) behind these judgments.
