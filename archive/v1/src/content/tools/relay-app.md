---
status: online
tags:
  - toolContent
entity_id: tool_relay_app
title: Relay.app
summary: A young US automation platform built around native AI steps and human-in-the-loop approval gates, useful for small teams that want supervised, agent-assisted workflows. The trade-off is a US vendor with cloud-only hosting and no EU data region, a smaller ecosystem than Zapier or Make, and the longevity risk of a seed-stage product.
best_for: Small teams that want supervised automations where AI steps and a human approval gate are first-class parts of the workflow, and that are comfortable with a US cloud vendor for non-critical processes.
avoid_if: You need EU data residency, self-hosting, a broad proven connector ecosystem, or a mature platform you can bet critical operations on today. Relay.app is cloud-only, US-hosted, and seed-stage.
permalink: false
seo:
  primary_query: Relay.app automation tool for small business
  secondary_queries:
    - Relay.app review for European SMBs
    - Relay.app vs Make
    - Relay.app human-in-the-loop automation
  search_intent: comparison
  target_question: Is Relay.app a good automation tool for European SMBs?
  direct_answer: >-
    Relay.app suits small teams that want AI steps and a human approval gate built
    into the workflow rather than bolted on. It is a seed-stage US vendor, cloud-only,
    with no EU data region, so it fits supervised, non-critical automations. Its DPA
    and subprocessor list are public and SCC-backed, which helps diligence. Confirm
    data handling and weigh the longevity risk before trusting it with critical work.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Relay.app is a young US automation platform whose differentiator is native AI
    steps and human-in-the-loop approval gates; it fits supervised SMB workflows but
    is cloud-only, US-hosted with no EU region, and carries seed-stage longevity risk.
  follow_up_questions:
    - Is Relay.app a good automation tool for European SMBs?
    - Does Relay.app offer an EU data region or self-hosting?
    - How does Relay.app's per-step pricing work?
    - What can an agent safely do inside Relay.app?
    - Does Relay.app have a public DPA and subprocessor list?
---

## Practical Take

Relay.app earns attention for one specific reason: it treats AI steps and human approval as native parts of a workflow, not afterthoughts. You can build a sequence that triggers on an event, runs an AI step to summarize or classify, branches on the result, and then pauses for a person to approve before it writes anything back. That approve-before-act pattern is exactly the agent-with-oversight model this directory favours, and it is the reason to look at Relay.app over a general-purpose automation tool.

### When it wins, and when it bites

It wins for a small team that wants supervised automation: lead routing with a human check, AI-assisted triage that a person confirms, or a draft-then-approve handoff. The chat-first builder is approachable and the native approval gate removes the usual hack of routing everything through Slack and hoping someone reviews it.

It bites in three places. The connector ecosystem is around 200 apps, narrower than [Zapier](/tools/zapier/) or [Make](/tools/make/), so a niche app may simply not be supported. It is cloud-only and US-hosted, so you get less data control than a self-hostable option like [n8n](/tools/n8n/). And it is young: founded in 2021, with its backed public launch in 2023. That is a real longevity risk for a tool you build operations on.

### Setup and ops reality

A first workflow is quick; the AI builder will scaffold one from a description. A reliable one needs an owner who understands where approval gates belong and how AI steps consume credits. This is a needs-admin tool once workflows branch, not a set-and-forget one.

### GDPR and data handling

Relay.app is operated by Relay.app Inc., a US company, so US jurisdiction is the starting point. There is no EU data region: the DPA states personal data may be processed and stored in the United States and other locations. The DPA is publicly available and incorporates EU Standard Contractual Clauses by reference. The subprocessor list is public and names AWS, Cloudflare, and Google for infrastructure plus several AI providers. The single most important diligence action: review which subprocessors and AI providers will see your data and confirm the SCC basis covers your transfers. This is not legal advice and does not certify GDPR compliance.

### Agent Fit

Two actions are safe to delegate. An agent can build or update a workflow that enriches and routes records between connected apps on a trigger, and it can run AI steps to summarize or classify incoming data before a human sees it. The clear approval trigger: any step that writes to a customer-facing system, sends an external message, or deletes records should hit the native approval gate before it runs live, which is the feature Relay.app is built around. After a bad run, an operator checks the workflow run history to see which step misfired and what it wrote, then manually repairs cross-system changes, because Relay.app shows what happened but cannot roll back writes pushed into other apps. Agent readiness verdict: the action surface is adequate, not strong. The API and webhooks are usable but documented as partial, and granular permissions, audit logs, and reversibility are limited, so scope tokens narrowly and treat agent writes as proposals. Note that the native AI steps are a product feature, not the same thing as agent readiness.

### Pricing, lock-in, and one non-obvious trade-off

Pricing is per step, with monthly step allowances plus AI credits. The Free plan covers 200 steps, Professional is around $19/month, and the Team plan adds up to 10 users for roughly $59/month; AI steps draw separately on credits. It is affordable to start, but two meters (steps and AI credits) make real costs harder to predict than a flat seat price, so model both before committing. Lock-in is moderate: there is no documented bulk export or backup path, and workflow logic with its AI steps and approval branches would need a manual rebuild elsewhere. The non-obvious trade-off: every AI step sends your data to a third-party model provider listed as a subprocessor, so the feature that makes Relay.app interesting is also a privacy decision you make on every run. Combined with seed-stage longevity risk, keep critical processes documented outside the platform. The scores behind this profile come from the [directory methodology](/methodology/).
