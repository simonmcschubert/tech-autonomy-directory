---
status: online
content_type: methodology_note
title: Lock-In Risk
summary: Lock-in risk measures how hard and costly it is to leave a tool, across data, configuration, workflows, reports, and integrations, not just whether a CSV export exists.
layout: layouts/article.njk
eyebrow: Methodology
permalink: /methodology/lock-in-risk/
seo:
  title: Lock-In Risk Methodology for Software Decisions
  primary_query: software lock-in risk methodology
  search_intent: methodology
  target_question: How does Tech Autonomy score software lock-in risk?
  direct_answer: >-
    Tech Autonomy scores lock-in risk by looking beyond CSV export to the full
    cost of leaving a tool: data, configuration, workflows, reports,
    integrations, permissions, and operating habits. Higher scores mean a future
    migration would need planning, testing, and ownership rather than a simple
    file export.
  schema_type: Article
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Lock-in risk is the practical switching cost of leaving a tool, including
    workflow logic and operating dependencies as well as data export.
  follow_up_questions:
    - Why is CSV export not enough to reduce lock-in?
    - What makes CRM lock-in higher than simple contact export?
    - How should a small team plan an exit path before adopting software?
---

Lock-in risk measures how hard and costly it would be to leave a tool, not whether the vendor traps you on purpose. The honest question for a European SMB is plain: if this tool became wrong for us in two years, what would it actually take to move off it? Export buttons are the easy part of that answer. The expensive part is everything built on top of the data.

## What the score measures

We look at switching cost across the whole footprint: the data itself, plus the configuration, workflows, forms, reports, templates, automations, permission models, and customer communication history wired around it. A CRM is not just contacts and deals; it is the forms feeding it, the routing rules, the saved reports a manager checks every Monday, and the email threads the team relies on. The more of that lives inside one tool, the higher the score.

## How to read the score

Higher means harder to leave. A high score signals that a future migration would be a project, not an afternoon, so the tool deserves a deliberate decision now and a documented exit path later. A low score means the tool holds a narrower slice of your operation and could be replaced with reasonable effort. HubSpot scores higher on lock-in than Pipedrive, mostly because its broader suite absorbs more of the surrounding workflow.

## The part most buyers underweight

CSV export is necessary but not the migration story. Records usually move. What does not move cleanly is logic: the automations, branching workflows, scoring rules, and the integrations stitching the tool to the rest of the stack. Portability of data is table stakes; portability of configuration and workflow is where lock-in actually concentrates, and it is rarely visible until you try to leave.

## What it does not claim

This is not a quality verdict or an accusation of vendor bad faith. High lock-in can be an acceptable trade for genuine value, and plenty of sticky tools are worth staying on. The score only sizes the cost of an exit so you can weigh it before you commit, not after.

## What evidence we use

Export depth and formats, API and webhook coverage, how much configuration and workflow logic can be rebuilt or extracted, and documented portability signals. We weigh these against how much of the operating surface the tool tends to absorb in practice.
