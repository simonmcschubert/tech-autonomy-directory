---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_wekan
layout: layouts/article.njk
eyebrow: Tool Profile
title: Wekan
summary: A self-hosted, MIT-licensed Trello-style Kanban board for teams that want full control over project data, with the longevity caveat of a single lead maintainer.
best_for: Small European teams that want a self-hosted, exportable Trello-style Kanban board and have someone to own hosting and backups.
avoid_if: Teams that need reporting, portfolio views, or a managed service with no infrastructure to run.
permalink: false
source_ids:
  - source_wekan_overview_2026_06
seo:
  primary_query: Wekan review
  secondary_queries:
    - Wekan self hosted kanban
    - Wekan open source Trello alternative
    - Wekan for small business
  search_intent: comparison
  target_question: Is Wekan a good project management tool for European SMBs?
  direct_answer: >-
    Wekan is a good fit for small European teams that want a self-hosted, MIT-licensed Trello-style Kanban board and have someone to own hosting and backups. The software is free, data residency is fully buyer-controlled, and boards export to JSON. It is a poor fit if you need reporting, portfolio views, or a managed service, and its single-maintainer model is a longevity risk to weigh.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Wekan is a free, self-hosted Kanban board with full data control and JSON export, but you own hosting, backups, and patching, and development is concentrated on one lead maintainer.
  follow_up_questions:
    - What is Wekan best for?
    - Is Wekan self-hostable and good for European SMBs?
    - Can agents act on Wekan boards through an API?
    - What should a buyer verify before using Wekan with personal data?
---

## Practical Take

Wekan is the right call for a small European team that wants a Trello-style Kanban board it fully controls, and the wrong call for a team that wants reporting dashboards or a service it never has to run. It is a community open-source project under the MIT license, built on Node.js, Meteor, and MongoDB, with no vendor-operated cloud. You host it yourself, so where the data lives is your decision. The honest caveat sits in the governance: development is concentrated on one lead maintainer, Lauri Ojansivu (xet7), who describes himself as a benevolent dictator over the project.

## Short Answer

Wekan wins when the job is simple, visual task tracking — boards, lists, cards, swimlanes, checklists — on infrastructure you own, and when keeping project data off third-party SaaS matters more than polish. It bites when a team expects Gantt charts, portfolio rollups, time tracking, or a hosted product with a support contract. The interface is functional rather than refined, and you are signing up to run a Meteor and MongoDB stack, not to log into someone else's.

## Best For

Small European teams and IT generalists who want self-hosted Kanban and have one person who can own where it runs, who has access, and how it is backed up. It suits privacy-conscious workflows where the appeal is keeping cards and attachments inside your own environment rather than a vendor's cloud.

Pricing signal: the software is free under MIT. There are no seats, tiers, or per-board fees. Your real cost is hosting plus operating time — a small VPS is enough to start, which keeps the cash cost low and the operational cost real. Commercial support is available separately through wekan.fi if internal ownership is thin.

## Avoid If

Teams that need reporting, portfolio management, resource planning, or a managed service with vendor-handled compliance paperwork. There is no DPA to sign and no subprocessor list to review, because there is no vendor cloud — that paperwork is yours to produce. Also avoid it when nobody is accountable for security patching: Wekan only supports the newest release, and stale Node.js or MongoDB versions are a real exposure.

Setup burden needs admin ownership: install and secure the stack, configure authentication, and keep it patched. Lock-in is low on data — boards export to JSON through the REST API and the board menu — but there is no native CSV export, and a full migration means a MongoDB dump plus attachments. The non-obvious trade-off is maintainer concentration: frequent releases are a strength, but a project leaning heavily on one person carries longevity and bus-factor risk that a multi-vendor stack does not. Weigh that before standardizing a whole team on it.

## Agent Fit

Delegatable actions: an agent can create cards on a triage board from incoming requests, and move or label cards based on rules, through the REST API, which covers boards, lists, cards, checklists, swimlanes, and custom fields with token authentication. Keep those writes scoped to a dedicated board and prefer a review column over silent updates to live work.

Human approval trigger: require approval before deleting boards or cards, or before changing due dates on client commitments. Wekan has no native undo or version history, so a destructive automated action is not cleanly reversible from inside the product.

Audit and recovery: after a bad run, check card activity history and outgoing webhook logs to see what changed, then restore from a recent MongoDB backup if records were deleted or corrupted. Make a tested database backup the prerequisite before widening any agent's permissions, because recovery lives in the database dump, not in the app.

Agent readiness verdict: adequate for technical agent use — the REST API is broad enough to drive boards programmatically — but reversibility and auditability are weak, so recovery depends on your backup discipline rather than the tool.

## GDPR And Data Handling

- **Vendor jurisdiction:** Wekan is a community open-source project, not a commercial vendor. It is lead-maintained by Lauri Ojansivu (xet7) with community contributors; commercial support runs separately through wekan.fi. There is no corporate entity behind the software itself.
- **EU data region:** entirely buyer-controlled. Wekan is self-hosted with no vendor cloud, so EU residency is whatever your deployment chooses.
- **DPA:** not found, and not applicable to the project — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting or support provider you contract.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with any third-party host.
- **Most important diligence action:** decide and document the hosting location, backup schedule, restore test, and who owns security patching before any personal data goes onto a board.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller and processor, so backups, patching, and access reviews are your responsibility.

## Alternatives

- Compare with other project management tools in the directory once that category hub is published.
- Consider a managed SaaS board when no one can own the infrastructure and patching.
- See the [scoring methodology](/methodology/) behind these judgments.
