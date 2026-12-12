---
status: online
tags:
  - toolContent
entity_id: tool_n8n
source_ids:
  - source_n8n_overview_2026_06
title: n8n
summary: A source-available, self-hostable workflow-automation tool from a German vendor, strong for technical and event-driven automation. Self-hosting keeps the licence bill low, but the real cost is operating it.
best_for: Technical European teams with someone who can run and maintain a deployment, wanting event-driven, API-and-webhook automation they control, with workflow data they can keep in an EU region of their choosing and AI/agent steps available natively.
avoid_if: You have no one to self-host or operate the platform and want a fully managed, non-technical, zero-maintenance automation tool. Managed cloud tiers exist, but they reintroduce the vendor-hosting question that self-hosting solves.
permalink: false
seo:
  primary_query: n8n for small business automation
  secondary_queries:
    - n8n review for European SMBs
    - is n8n good for GDPR
    - self-hosted workflow automation tool
  search_intent: comparison
  target_question: Is n8n a good automation tool for European SMBs?
  direct_answer: >-
    n8n fits technical European teams that can self-host and want event-driven,
    API-and-webhook automation they control, with workflow data kept in an EU
    region of their choosing and AI and agent steps available natively. The
    licence is source-available, not classic open source, so confirm the terms.
    The real cost is operating it, which makes it a poor fit for teams without a
    deployment owner.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    n8n is a source-available, self-hostable workflow-automation tool from a
    German vendor that gives technical European teams strong control over
    event-driven automation and data residency, in exchange for owning hosting
    and operations.
  follow_up_questions:
    - Is n8n open source or source-available?
    - Can self-hosting n8n keep my workflow data in the EU?
    - Does n8n have a DPA and a public subprocessor list?
    - What can an agent safely do inside n8n?
    - How hard is it to move workflows off n8n?
---

n8n earns its place when control matters more than convenience. It is source-available and self-hostable, so a technical European team can run it on infrastructure it owns, keep workflow data in a region it chooses, and build event-driven automation against APIs and webhooks without routing everything through a third party. The vendor, n8n GmbH, is based in Germany, which is a genuinely useful jurisdiction signal for EU-conscious buyers. The catch is the mirror image of the strength: self-hosting moves the cost from a licence line into operator time.

### When it wins, and when it bites

It wins for teams with at least one person comfortable running and maintaining a deployment, who need flexible, event-driven workflows rather than a few simple triggers. The node model handles branching, transformation, error paths, and API calls that operator-friendly tools struggle with, and AI and agent steps are part of the model rather than bolted on.

It bites when no one owns the infrastructure. If you want a managed service with vendor support and no servers to patch, the self-hosted path is the wrong shape, and the managed cloud reintroduces the hosting-jurisdiction question that self-hosting solves.

### The control-versus-maintenance trade-off

Self-hosting gives you the strongest version of control: where data lives, which version you run, who holds the credentials. It also gives you the bill that comes with it. Building a workflow is approachable; keeping the platform healthy is the ongoing work of upgrades, credential storage, error handling, and backups. That is why it scores high on complexity. Budget recurring operator time, not just a setup afternoon.

### GDPR and data-handling diligence

The vendor entity is German, with EU presence, which is a strong starting signal. n8n publishes a privacy policy, a DPA, and a public subprocessor list, so the evidence baseline is better than most automation tools. Self-hosting then lets you keep personal data in an EU region you control rather than residency you have to trust. None of this certifies GDPR compliance, and this page is not legal advice. The single most important diligence action: if you use managed cloud rather than self-hosting, confirm the data region, subprocessor locations, and DPA terms in writing before signing; source-available licensing does not by itself satisfy GDPR.

### Agent Fit

Two things are safe to delegate. An agent can build or update a workflow that moves and enriches records between connected systems when a webhook fires, and it can transform or route data inside a flow before it reaches the next step. The clear approval trigger: any workflow that writes to a customer-facing or external system, or that touches stored credentials, should route to a human before it runs live. After a bad run, check the execution history and node-level logs to see what fired, then restore the affected workflow from your own backup, because recovery depends on the backups you maintain. Agent readiness is strong as an automation substrate: the API is solid and webhooks, OAuth, and native workflows give real action surfaces. But granular permissions and audit logs are only partial, so scope credentials narrowly and treat agent writes as proposals, not autopilot.

### Lock-in and export reality

Lock-in is low by design. Workflows are exportable, self-hosting gives you portability, and the backup and recovery signal is strong when you run it yourself. The practical catch: a migration is not just exporting a file, because moving flows still depends on the specific nodes, credentials, and connected services you wired up.

The non-obvious trade-off: the licence is source-available under a fair-code Sustainable Use License, not OSI open source, so confirm the terms fit your use rather than assuming open-source freedoms. And self-hosting does not remove lock-in so much as relocate it: you stop depending on a vendor's roadmap and start depending on whoever maintains your instance. For a team with that person, n8n is a sovereign-enough choice on jurisdiction, data residency, and portability. For a team without one, the maintenance debt is the hidden price. The scores behind this profile come from the [directory methodology](/methodology/).
