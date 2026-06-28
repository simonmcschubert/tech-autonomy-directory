---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_kanboard
layout: layouts/article.njk
eyebrow: Tool Profile
title: Kanboard
summary: A minimalist, self-hosted open-source Kanban tool for small European teams that want a low-maintenance task board they fully control.
best_for: Small European teams that want a simple, stable, self-hosted Kanban board without SaaS lock-in.
avoid_if: Teams needing portfolio management, polished client collaboration, or a vendor to sign a DPA with.
permalink: false
source_ids:
  - source_kanboard_overview_2026_06
seo:
  primary_query: Kanboard review
  secondary_queries:
    - Kanboard open source review
    - Kanboard for small business
    - Kanboard self hosted
  search_intent: comparison
  target_question: Is Kanboard a good project management tool for European SMBs?
  direct_answer: >-
    Kanboard is a strong fit for small European teams that want a simple,
    self-hosted Kanban board they fully control. It is free, MIT-licensed,
    and runs as a lightweight PHP app, so data residency is your choice and
    there is no vendor cloud. It is a poor fit for portfolio management,
    client collaboration, or teams that need a vendor to sign a DPA.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Kanboard is a minimalist, MIT-licensed, self-hosted Kanban tool that wins
    on low maintenance and full data control, but its deliberate simplicity
    and single-maintainer model cap its feature ceiling.
  follow_up_questions:
    - What is Kanboard best for?
    - Is Kanboard self-hostable and good for European SMBs?
    - Who maintains Kanboard and is it still active?
    - What should a buyer verify before using Kanboard with personal data?
---

## Practical Take

Kanboard is the right call for a small European team that wants a no-frills task board it runs and owns, and the wrong call for anyone expecting Asana-style project management. It is free software under the [MIT License](https://github.com/kanboard/kanboard), a PHP application you self-host, mainly developed by Frédéric Guillot with 334+ contributors. There is no commercial vendor and no official managed cloud, so where the data lives is your decision.

The defining trait is restraint. Kanboard does one thing — Kanban boards with tasks, swimlanes, subtasks, due dates, and simple automatic actions — and it does it without the surface area that makes bigger tools heavy to administer. That simplicity is the feature, not a limitation to apologize for.

## Best For

Small teams and IT generalists who want a visual board for internal work, kept on infrastructure they control. It shines when one person can run a small Linux box with PHP 8.1+ and SQLite or PostgreSQL, and when the team values a tool that stays the same year to year rather than shipping a redesign every quarter.

Pricing signal: the software is free, with no seats, tiers, or per-user metering. Your only real cost is hosting plus operating time. A small VPS is more than enough, so cash cost stays low while operational cost stays honest — someone has to own patching and backups.

## Avoid If

Teams that need portfolio views, resource planning, Gantt-grade scheduling, or polished external client collaboration. Kanboard is a board, not a project management suite, and pushing it past that is friction. Also avoid it when you want a vendor to sign a data processing agreement and hand you a subprocessor list: there is no vendor cloud and no company to contract with for the software itself.

Setup needs admin ownership. Installation is genuinely light — copy the files, point it at a database, secure the web server — but keeping it patched, backed up, and access-reviewed is on you. The non-obvious trade-off is the maintenance model: the project is stable and well-tested but in maintenance mode, led mainly by one developer who ships fixes rather than major new features. That is reassuring for stability and a real consideration if you expect the roadmap to expand with your needs.

Lock-in is low. Tasks and boards export via CSV and the JSON-RPC API, and because you hold the database you can back up and migrate the whole instance directly.

## Agent Fit

Delegatable actions: through the [JSON-RPC API](https://docs.kanboard.org/v1/api/), an agent can create tasks from approved intake (for example, turning triaged email or form submissions into cards in a specific column) and move or tag tasks to keep a board current, when the API token, project scope, and destination column are tightly constrained. Prefer creating cards in a review column over writing directly into active work.

Human approval trigger: require a human before an agent deletes projects or tasks, changes due dates tied to external commitments, or alters user permissions. Those are the actions that turn a helpful automation into a silent operational incident.

Audit and recovery: after a bad run, review the project activity stream and task change history to find what the agent touched, then restore from a recent database backup if records were corrupted, and narrow the API token's project scope before re-enabling the workflow. Keep a tested backup; the activity stream tells you what happened, but the database backup is what gets you back.

Agent readiness verdict: strong for technical agent use — the JSON-RPC API covers full task, project, and column operations with token-based auth, and webhooks let flows react to board events — but governance, logging depth, and rollback all depend on how you operate the instance.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no commercial vendor. Kanboard is a community open-source project led by Frédéric Guillot, so there is no company headquartered anywhere to assess. If you buy third-party managed hosting or support, that provider becomes the entity to vet.
- **EU data region:** entirely buyer-controlled. Because Kanboard is self-hosted only, EU residency is whatever your chosen server and database location provide.
- **DPA:** not found, and not applicable to the project itself. Self-hosting makes you the data controller, so there is no upstream processor agreement for the software. Get a DPA from any hosting provider you use.
- **Subprocessor list:** not found, for the same reason — the project runs no cloud and no subprocessors. Confirm subprocessors with any hosting or support vendor you contract.
- **Most important diligence action:** decide and document the hosting region, backup location, export and restore test, and who owns security patching before you put personal data on a board.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you both controller and processor, so backups, patching, and access reviews are your responsibility.

## Alternatives

- Compare with other project management tools in the directory once that category hub is published.
- Consider managed SaaS when admin capacity, not features, is the real bottleneck and you would rather sign a DPA than run a server.
- See the [scoring methodology](/methodology/) behind these judgments.
