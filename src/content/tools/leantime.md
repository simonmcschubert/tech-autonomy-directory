---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_leantime
layout: layouts/article.njk
eyebrow: Tool Profile
title: Leantime
summary: An open-source, goals-first project management tool aimed at small teams and non-project-manager founders who want planning, strategy, and execution in one place they can self-host.
best_for: Small teams and solo founders who want lightweight strategy, goals, and task execution in one self-hostable tool, including those who find conventional PM tools overwhelming.
avoid_if: Teams that only need a simple kanban board, or teams without anyone to own hosting, upgrades, and process design.
permalink: false
source_ids:
  - source_leantime_overview_2026_06
seo:
  primary_query: Leantime review
  secondary_queries:
    - Leantime project management for small business
    - Leantime open source self-hosted
    - Leantime ADHD project management
  search_intent: comparison
  target_question: Is Leantime a good project management tool for European SMBs?
  direct_answer: >-
    Leantime is worth shortlisting for small European teams and founders who want
    goals, strategy, and task execution in one open-source tool they can self-host
    under AGPL-3.0. It fits people who find conventional PM tools overwhelming. It is
    a weaker fit if you only need a kanban board, or have nobody to own hosting,
    upgrades, and the cross-border data question on its US cloud.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Leantime is a goals-first, self-hostable project management tool for small teams
    and non-PM founders. Self-hosting is free under AGPL-3.0; the managed cloud is a
    US-jurisdiction service with no public DPA or EU data region, so weigh hosting
    control against the maintenance and GDPR diligence it pushes onto you.
  follow_up_questions:
    - What is Leantime best for?
    - Is Leantime open source and self-hostable?
    - Where is Leantime hosted and who is the vendor?
    - What should European SMBs verify before using Leantime?
---

## Practical Take

Leantime is one of the few project management tools that starts with the question "why are we doing this work?" rather than "what's on the board?" It bundles goals, a research and ideation layer, timelines, and task execution into one open-source package, and it is explicitly built for non-project-managers, including founders who find ClickUp or Jira overwhelming. The project markets itself as designed with ADHD, autism, and dyslexia in mind, and that focus shows up as fewer configuration knobs and stronger guidance, not just lighter visuals. For a small European team or a solo founder who wants strategy and execution in one place they control, that is a real and uncommon fit.

It bites in two predictable ways. First, the ecosystem is small. Compared with the incumbents, you get fewer native integrations, a thinner plugin marketplace, and a smaller pool of people who already know the tool. Second, if all you actually need is a shared kanban board, Leantime's goals-and-strategy framing is overhead you will not use. The strategic layer is the reason to pick it; if it does not match how your team thinks, a simpler tool will get less resistance.

Self-hosting is the control story, and the cost is honest. The open-source build is free under AGPL-3.0 and runs from Docker or a small VPS, which lets you keep all project data inside EU infrastructure you choose. In exchange your team owns backups, upgrades across frequent releases (v3.9.x by mid-2026), patching, and monitoring. Advanced features ship as marketplace plugins rather than in the core, so budget for that if you want them. Setup is approachable for anyone comfortable with Docker, but it is not zero-touch, and "free license" is not the same as "free to run."

The managed cloud removes that operational load for $10 per user per month, or $8 per user per month billed annually, on a single all-features plan. That is mid-range and predictable, with no seat-tier cliffs. The trade-off moves to jurisdiction, covered below.

### Agent Fit

Leantime exposes a JSON-RPC 2.0 API authenticated with hashed API keys, and the team ships an official MCP bridge server (a marketplace plugin plus a personal access token) so assistants like Claude can talk to a Leantime instance directly. That is a stronger agent surface than most small PM tools offer.

Delegatable actions: an agent can draft tasks and to-dos under an approved goal or milestone, and it can summarize blockers, overdue items, and progress across a project for a status update. Keep these as draft or queued writes against constrained projects.

Approval triggers: require a human before reprioritizing active work, deleting or archiving a project, or reassigning ownership. Priority is the thing Leantime is built to manage, so an agent silently reshuffling it is the failure mode to prevent.

Audit and recovery: after a questionable run, check task and milestone change history, recent API-key activity, and your own backup, then restore from it if writes went wrong. Self-hosting means recovery quality is whatever your backup discipline is, so test a restore before you delegate anything.

Agent readiness verdict: adequate-to-good for a tool this size, thanks to the JSON-RPC API and the official MCP bridge, but keep agent writes narrow until you have proven your rollback path.

### GDPR And Data Handling

- **Vendor jurisdiction:** US. The commercial entity is Hyve5, Inc., doing business as Leantime, headquartered in the Charlotte, North Carolina area. Treat the managed cloud as a US-jurisdiction service.
- **EU data region:** not documented for the cloud, and the privacy policy confirms personal data may be transferred from the EEA to the company's US office. If EU residency matters, self-host in your own EU environment.
- **DPA:** not found. No Data Processing Agreement is published or referenced in the privacy policy; request one before putting personal data in the cloud.
- **Subprocessor list:** not found. No public list; ask for the current one for the cloud plan.
- **Most important diligence action:** decide hosting first. Self-host in EU infrastructure to keep residency and access in your hands, or, if you use the cloud, get the DPA, subprocessor list, SCCs, and a data-region commitment in writing before you commit personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access under your control, but it also makes you responsible for backups, patching, and access reviews as the operator.

A non-obvious trade-off: the same goals-first design that makes Leantime calming for a small team also concentrates judgment in the priority and goal structure. That is exactly where you should be most conservative with automation, because a wrong agent edit there quietly steers the whole team, not just one card.

## Alternatives

For the full European SMB shortlist and the reasoning behind these judgments, see the [scoring methodology](/methodology/). Other open-source, self-hostable project management options are worth comparing once their profiles are published.
