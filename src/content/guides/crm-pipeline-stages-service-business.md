---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
layout: layouts/article.njk
eyebrow: Guide
title: CRM Pipeline Stages For A Service Business
summary: An opinionated default CRM pipeline for a European service business — Lead, Qualified, Proposal/Scope, Negotiation, Won, then a handoff to delivery — with clear entry and exit criteria and guidance on where light automation helps and where a human stays in the loop.
permalink: /guides/crm-pipeline-stages-service-business/
seo:
  primary_query: CRM pipeline stages service business
  secondary_queries:
    - sales pipeline stages for agency
    - CRM stages for consulting business
    - how many pipeline stages should a service business have
  search_intent: how_to
  target_question: What CRM pipeline stages should a service business use?
  direct_answer: >-
    A European service business should default to five working stages plus a
    delivery handoff: Lead, Qualified, Proposal/Scope, Negotiation, Won, then
    handoff to delivery. Fewer stages with clear entry and exit criteria beat a
    long pipeline of vanity steps, because each stage only earns its place if it
    changes the next action and stays clean enough to report on.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    Default to five stages plus a delivery handoff — Lead, Qualified,
    Proposal/Scope, Negotiation, Won — each with explicit entry and exit
    criteria. Fewer stages keep data clean and reporting honest; automate
    reminders and the won-deal handoff, but keep client-facing emails under
    human approval.
  follow_up_questions:
    - How many stages should a service business pipeline have?
    - What is the difference between Won and delivery handoff?
    - Where should a service business automate its pipeline?
---

For most European service businesses — an agency, a consultancy, or a professional-services firm — the right pipeline is short and strict: **Lead → Qualified → Proposal/Scope → Negotiation → Won, then a handoff to delivery.** Five working stages, each with a written entry and exit rule, plus one moment that suite-built pipelines usually ignore: the point where a sold deal becomes someone's delivery problem.

The hard part is not naming stages. It is resisting the urge to add more of them. A stage only earns its place if moving a deal into it changes what someone does next. Everything else is decoration that quietly rots your reporting.

## The Recommended Default Pipeline

This is the pipeline we would set up first for a small service business, before tailoring it. Each stage has an entry test (what makes a deal belong here) and an exit test (what must be true to move it on). The "next action" column is the point of the stage — if there is no clear next action, the stage is doing nothing.

| Stage | What it means (entry / exit criteria) | Typical next action |
|---|---|---|
| Lead | **Enter:** a real person or company with a plausible need has been captured, with an owner and a source. **Exit:** you have made contact and confirmed there is something to discuss. | Reach out, log the first conversation, decide whether to qualify or drop. |
| Qualified | **Enter:** fit, budget signal, decision path, and rough timing are good enough to invest sales time. **Exit:** you understand the problem well enough to scope work. | Run a discovery call or scoping session; agree what a proposal would cover. |
| Proposal / Scope | **Enter:** scope is understood and a proposal or statement of work is being written or sent. **Exit:** the client has the proposal and you are waiting on a response. | Send the proposal; set a follow-up date; record the value and expected start. |
| Negotiation | **Enter:** the client has engaged with the proposal and terms, price, or scope are being discussed. **Exit:** a verbal or written yes, or a clear no. | Resolve open points, get sign-off, or close the deal as lost with a reason. |
| Won | **Enter:** the client has committed — signed, agreed in writing, or paid a deposit per your own rule. **Exit:** delivery has acknowledged the work and owns it. | Trigger the handoff: assign delivery, schedule kickoff, confirm what was sold. |
| Handoff to delivery | **Enter:** a won deal that delivery has not yet picked up. **Exit:** delivery confirms it has the scope, contacts, and context to start. | Hand over the deal context; close the sales record; open delivery's own tracking. |

Add a **Lost** outcome alongside Won — not a stage deals pass through, but a closed state with a required reason (price, timing, no decision, lost to competitor). Lost reasons are the cheapest market research a service business gets.

## Why Fewer Stages Beat Many

Long pipelines feel rigorous and report worse. A service business that runs eight or ten stages — "Contacted", "Meeting Booked", "Meeting Held", "Proposal Drafting", "Proposal Sent", "Follow-up 1", "Follow-up 2" — is mostly tracking activity, not commitment. Those stages drift, because two people will disagree about whether a deal is in "Follow-up 1" or "Negotiation", and the pipeline stops meaning the same thing to everyone.

The test for keeping a stage is simple: **does entering it change what someone does next, and can two people agree a deal belongs there?** If the answer to either is no, fold it into a neighbouring stage and track the detail as an activity or a field instead. "Meeting booked" is a task on a Qualified deal, not a stage. A short pipeline that everyone reads the same way produces forecasts you can trust; a long one produces a number nobody believes.

The exception is genuinely distinct sales motions. If you sell both fast retainers and long, multi-stakeholder implementation projects, those may deserve **separate pipelines** rather than extra shared stages — each kept short — so one motion's complexity does not pollute the other's reporting.

## Defining Entry And Exit Criteria People Actually Use

A stage without a written exit rule is a stage that fills up and never empties. The most common failure in a service-business pipeline is a bloated "Qualified" or "Negotiation" column full of deals that went quiet months ago, because nobody defined what should push them out.

Write the criteria in plain language and keep them somewhere the team sees, not buried in a vendor's help docs:

- **Make exit criteria observable.** "Qualified" should exit on a fact — discovery call held, scope agreed — not on a feeling that the deal is "warm".
- **Define what closes a stale deal.** Decide the rule, for example: no client response after two follow-ups over three weeks moves the deal to Lost (reason: no decision). Without it, your pipeline value is fiction.
- **Keep one owner per deal at every stage.** A deal with no owner has no next action, and a stage with no next action is the same as no stage.
- **Agree the Won rule explicitly.** Signed contract, written go-ahead, or deposit paid — pick one and hold to it, because "Won" is the number the rest of the business plans around.

## The Sales-To-Delivery Handoff

This is the stage most generic CRM templates miss, and the one that matters most to a service business. A product company's pipeline can end at "Won". Yours cannot, because winning the deal is the moment the real work — and the client relationship — transfers to people who were not in the room when it was sold.

Treat the handoff as a deliberate stage with its own exit test: delivery has confirmed it holds the scope, the day-to-day contact, what was promised, the deadline or risk raised during sales, and the files or links it needs. The handoff is complete only when delivery acknowledges ownership — not when sales marks the deal Won and walks away. The classic service-business failure is the silent handoff: the deal flips to Won, delivery learns about it late, and the client repeats things they already told the salesperson. A required handoff step, even a simple checklist, prevents the most expensive kind of churn — the client who leaves because onboarding felt chaotic.

For the structure behind a clean handoff and where it should live, see the [service-business CRM and automation stack](/stacks/service-business-crm-automation/).

## Where Light Automation Helps — And Where It Does Not

Pipeline stages are exactly where modest automation pays off, because the triggers are clear and the actions are internal. Keep it boring and few enough that one person can read every active rule.

Safe to automate without human approval:

- **Stage reminders** — nudge the deal owner when a deal has had no activity for a set period, so stale deals surface instead of hiding.
- **Won-deal handoff trigger** — when a deal enters Won, create the delivery handoff task and notify the delivery owner.
- **Internal notifications** — tell the team when a proposal is sent or a deal moves to Negotiation.
- **Capture and tagging** — add a new form submission as a Lead with its source recorded.

Keep under human approval, audit, or a rollback plan:

- **Any client-facing email or message**, especially AI-drafted text — a wrong tone or a wrong name at the proposal stage costs more than the time it saved.
- **Automatic stage movement** based on weak signals — let people move deals; let automation react to the move.
- **Bulk edits, merges, or deletes** of contacts and deals.

The principle is the same as elsewhere in this directory: native AI features are not agent readiness. What makes a pipeline safe to automate is clean stage data, a narrow action surface, a clear approval boundary, and a recent export you could restore from after a bad run. The deeper version of that boundary is in [agent-ready CRM](/guides/agent-ready-crm/) and the [CRM automation approval workflow](/guides/crm-automation-approval-workflow/).

## Keeping Stage Data Clean For Reporting And Agents

A pipeline is only as honest as its dirtiest column, and the same hygiene that makes reporting trustworthy is what makes the data safe for an agent to read or act on. Garbage stages produce garbage forecasts and unsafe automation in equal measure.

- **Empty stale deals on a rhythm.** A monthly pass that closes dead deals with a reason keeps every stage's value real.
- **Require the fields each stage needs, and no more.** Owner, value, and next action are usually enough; resist mandatory fields that get filled with junk to clear a form.
- **Keep stage meaning stable.** If the team starts using a stage differently, fix the definition rather than letting it drift.
- **Export regularly.** A periodic export is both your recovery path after a bad bulk change and your portability if you ever switch CRM.

**Privacy note:** capture only what a stage actually needs to do its job. A Lead needs a contact and a source, not a dossier; sensitive notes from a sales call should not live in the CRM unless there is a clear reason and the right people are limited to seeing them. Minimising what you store keeps the pipeline clean, lowers your exposure, and matches the data-minimisation expectation set out in EU data-protection guidance for SMEs. This is general guidance for keeping pipeline data lean, not legal advice — for obligations specific to your business, confirm with a qualified adviser.

## Related Questions

### How many stages should a service business pipeline have?

Five working stages plus a delivery handoff is a strong default: Lead, Qualified, Proposal/Scope, Negotiation, Won, then handoff. Keep a stage only if entering it changes the next action and two people would agree a deal belongs there. If you run genuinely different sales motions, use separate short pipelines rather than one long shared one.

### What is the difference between Won and delivery handoff?

Won means the client has committed by your own rule — signed, agreed in writing, or deposit paid. Handoff means delivery has actually picked the work up and confirmed it holds the scope, contacts, and context. A deal can be Won but not handed off, and that gap is where service businesses lose new clients to a chaotic start.

### Where should a service business automate its pipeline?

Automate internal, clearly triggered actions: stale-deal reminders, the won-deal handoff task, internal move notifications, and capturing form submissions as leads. Keep client-facing messages, automatic stage changes, and bulk edits under human approval, and keep a recent export so a bad automated run can be reversed.

## Related Pages

- [CRM for European SMBs](/categories/crm/) — the category guide and tool shortlist.
- [Service-business CRM and automation stack](/stacks/service-business-crm-automation/) — the full stack this pipeline fits into.
- [Agent-ready CRM](/guides/agent-ready-crm/) — what makes pipeline data safe for an agent to use.
- [CRM automation approval workflow](/guides/crm-automation-approval-workflow/) — where human approval stays in an automated pipeline.
