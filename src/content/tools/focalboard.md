---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_focalboard
layout: layouts/article.njk
eyebrow: Tool Profile
title: Focalboard
summary: An open-source, self-hosted Trello and Notion alternative for project boards, now effectively unmaintained as a standalone product, assessed through control, GDPR, recovery, and agent-governance trade-offs.
best_for: Small teams that want a simple self-hosted Kanban board and can accept an unmaintained codebase they patch themselves.
avoid_if: Teams that need an actively maintained tool with a roadmap, security updates, or vendor-backed support.
permalink: false
source_ids:
  - source_focalboard_overview_2026_06
seo:
  primary_query: Focalboard project management for small business
  secondary_queries:
    - Focalboard self hosted Trello alternative
    - is Focalboard still maintained
    - Focalboard open source review
  search_intent: comparison
  target_question: Is Focalboard a good project management tool for European SMBs?
  direct_answer: >-
    Focalboard is a clean self-hosted Trello-style board, but as a standalone product it has been unmaintained since August 2024, when Mattermost moved boards into a separate plugin and the repo went community-supported with no roadmap. For European SMBs that means no security patches unless you do them. Use it only for a simple internal board you can fork and own; otherwise pick a maintained alternative.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Focalboard is a self-hosted, open-source Kanban board from Mattermost, but the standalone project has been unmaintained since August 2024, so European SMBs inherit all security patching with no upstream roadmap and should prefer a maintained alternative for anything important.
  follow_up_questions:
    - Is Focalboard still maintained in 2026?
    - What license is Focalboard released under?
    - Can European SMBs self-host Focalboard in the EU?
    - What should a buyer verify before using Focalboard with personal data?
---

## Practical Take

Focalboard is a tidy, self-hosted alternative to Trello and Notion for Kanban-style project boards, and it would be an easy recommendation if it were still being built. It is not. As a standalone product it has been unmaintained since August 2024, when Mattermost, Inc. folded board features into a separately maintained [Mattermost plugin](https://github.com/mattermost/mattermost-plugin-boards) and moved the standalone code to a community repository with an open call for maintainers. The repository carries a plain warning that it is not currently maintained. For a European SMB, that single fact outweighs every feature comparison: choosing Focalboard means adopting a codebase with no roadmap and no upstream security patches.

## Short Answer

Focalboard wins in one narrow case: you want a free, simple, self-hosted board for internal task tracking, you can read and patch Go and TypeScript, and the data is not sensitive enough that a missed security fix becomes a real incident. It runs as a Personal Desktop app or a multi-user Personal Server, and the boards themselves are pleasant to use. It bites everywhere maintenance matters. There is no vendor roadmap, no guaranteed CVE response, and a backlog of open issues that nobody is committed to closing. For most teams that need a board they can rely on for a few years, the honest answer is to look elsewhere.

## Best For

Small technical teams that want a lightweight self-hosted Kanban board and treat Focalboard as code they own rather than a product they depend on. It fits best when one person is comfortable running a Go/TypeScript service, watching its dependencies, and applying their own patches — effectively maintaining a soft fork.

Pricing signal: the software is free. It is open source with no seats, tiers, or metering, so the cash cost is hosting plus your time. The real cost is the engineering attention an unmaintained dependency demands, which is easy to underestimate and hard to drop once the team relies on the board.

## Avoid If

Almost any team that needs an actively maintained tool. Avoid Focalboard if you need a security-patched roadmap, vendor support, or assurance that bugs you hit will be fixed by someone other than you. The standalone project has had no committed maintainer since August 2024, so a future vulnerability in Focalboard or its dependencies is your problem to find and fix.

Setup burden needs admin ownership: deploy the server (Docker is the common path), secure it, manage the database and file store, and own backups and restores. Lock-in is low on data — boards export to a Focalboard archive and to CSV, and the REST API can read board and card data — but the deeper lock-in is operational: once a team lives in an unmaintained tool, migrating off it later still costs real time.

## Agent Fit

Delegatable actions: an agent can create draft cards on a board from approved intake notes, and post status summaries of overdue cards by owner, when credentials and the target board are tightly scoped. Keep early automation in draft or review mode rather than letting it write directly to active boards.

Human approval trigger: require human approval before an agent deletes a board or card, or changes due dates on cards that represent client commitments. Those are the actions that turn a convenience into a silent operational incident.

Audit and recovery: Focalboard records card and board changes, so after a bad run an operator should review the affected board's history, identify changed or deleted cards, and restore from a database backup if needed — then tighten the agent's token scope before re-enabling it. Recovery depends entirely on backups you run yourself, because there is no vendor-side restore.

Agent readiness verdict: limited. The REST API exists and can move data, but it is thin, under-documented for automation, and frozen by the lack of maintenance, so treat agent use as experimental rather than dependable.

## GDPR And Data Handling

- **Vendor jurisdiction:** Focalboard originates from Mattermost, Inc., a US company incorporated in California and headquartered in Palo Alto. The standalone project is now community-supported with no committed maintainer.
- **EU data region:** entirely buyer-controlled. Because Focalboard is self-hosted (Personal Server or Docker) with no vendor cloud, EU residency is whatever infrastructure you deploy it on.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the data controller, so there is no upstream processor agreement. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason; the project runs no cloud subprocessors. Confirm subprocessors with your host.
- **Most important diligence action:** because the code is unmaintained, decide who owns security patching and dependency monitoring before any personal data goes into Focalboard, and document the backup and restore test alongside it.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you the controller and processor, so patching, backups, and access reviews are your responsibility — and with Focalboard, the patching part has no upstream help.

## Alternatives

- A maintained, vendor-backed board tool is the safer default for any team that does not want to own a codebase, and is the right call for anything client-facing or sensitive.
- A simpler shared spreadsheet or issue tracker can cover lightweight task tracking without the maintenance liability of running an unmaintained service.
- See the [scoring methodology](/methodology/) behind these judgments.
