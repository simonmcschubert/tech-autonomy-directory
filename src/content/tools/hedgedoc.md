---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_hedgedoc
layout: layouts/article.njk
eyebrow: Tool Profile
title: HedgeDoc
summary: A self-hosted, open-source collaborative Markdown editor for shared notes and docs, assessed through control, privacy, recovery, and agent-governance trade-offs for European SMBs.
best_for: Technical teams that want self-hosted, real-time collaborative Markdown notes and meeting docs they fully control.
avoid_if: Teams that need a structured knowledge base with hierarchy, permissions, and approval workflows.
permalink: false
source_ids:
  - source_hedgedoc_overview_2026_06
seo:
  primary_query: HedgeDoc review
  secondary_queries:
    - HedgeDoc open source collaborative markdown
    - HedgeDoc self hosted for small business
    - HedgeDoc knowledge base alternative
  search_intent: comparison
  target_question: Is HedgeDoc a good knowledge base tool for European SMBs?
  direct_answer: >-
    HedgeDoc is a self-hosted, open-source collaborative Markdown editor under AGPL-3.0, best for technical European SMBs that want shared notes and meeting docs they fully control. It is a real-time co-editing tool, not a structured knowledge base with hierarchy and approvals. You host it yourself, so EU residency is your choice, but the 2.0 rewrite has been a long-running alpha.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    HedgeDoc is a free, self-hosted collaborative Markdown editor for shared notes and docs; it gives buyer-controlled EU hosting and Markdown portability, but it is not a structured wiki and its 2.0 rewrite has stalled in long alpha.
  follow_up_questions:
    - What is HedgeDoc best for?
    - Is HedgeDoc a knowledge base or a collaborative editor?
    - Is HedgeDoc still actively developed?
    - How portable is data out of HedgeDoc?
    - What should European SMBs verify before using HedgeDoc with personal data?
---

## Practical Take

HedgeDoc is the right call for a technical European SMB that wants real-time collaborative Markdown notes on infrastructure it owns, and the wrong call for a team expecting a structured knowledge base with folders, permissions, and approval flows. It is a community-driven open-source project under AGPL-3.0, forked from the HackMD/CodiMD Community Edition, with no vendor-operated cloud. You run it yourself, so where the notes live is your decision.

## Short Answer

HedgeDoc wins when the job is shared, fast-moving documents: meeting notes that several people edit at once, runbooks, retrospectives, and lightweight docs written in Markdown. It bites when someone expects a proper wiki — nested page trees, fine-grained access control, review-and-publish workflows, and structured templates. HedgeDoc is a collaborative editor first; organization beyond per-note sharing is thin. Treat it as a better shared scratchpad, not a system of record.

The honest caveat is momentum. HedgeDoc 1.x is stable but in maintenance-only mode, and HedgeDoc 2.0 is a complete rewrite that has been in alpha for a long stretch (roughly 88% of the milestone closed as of early 2026, per the project tracker). It is still moving, but slowly, and that uncertainty belongs in any adoption decision.

## Best For

Technical SMBs and IT generalists who want self-hosted, real-time Markdown collaboration and can own the runtime. It is most useful when one person can run a small Node.js service with a database, manage authentication (LDAP, OAuth, and SAML are supported), and keep backups boring enough to test. It runs comfortably on modest hardware, even a Raspberry Pi.

Pricing signal: the software is free under AGPL-3.0. There are no seats, tiers, or metering, and there is no official managed plan. Your real cost is hosting plus operating time — a small VPS and a few hours a month of admin attention, more if you want single sign-on and reliable restores.

## Avoid If

Teams that need a structured knowledge base with hierarchy, granular permissions, and approval workflows. HedgeDoc organizes around individual notes and sharing links, not a governed page tree, so it is a poor fit as a company wiki or a help-center backend. Also avoid it when nobody is clearly accountable for security patching, access reviews, and restore testing — unmanaged self-hosting can create more risk than a well-governed hosted tool.

The non-obvious trade-off: HedgeDoc's collaboration strength is exactly why it is not a knowledge base. Real-time co-editing and frictionless sharing optimize for speed, not for the structure, ownership, and lifecycle controls a durable knowledge base needs. Pair it with a real wiki if you need both.

Setup burden needs admin ownership: install Node.js and a database, secure the instance, wire up auth, and keep it patched. Lock-in is low — content is Markdown and exports cleanly — but migration still depends on how you handle attachments, share links, and any custom auth setup.

## Agent Fit

Delegatable actions: an agent can draft or update note content from approved Markdown sources through the documented API, and assemble meeting docs from a template when inputs and the target note are tightly scoped. Keep early automation writing to dedicated draft notes rather than shared production documents.

Human approval trigger: require human sign-off before an agent changes a widely shared note, alters access on a sharing link, or deletes content. In a co-editing tool, an unattended write lands live for everyone immediately, so that boundary is what keeps acceleration from becoming a silent incident.

Audit and recovery: HedgeDoc keeps document revision history, so after a bad run an operator can review note revisions, compare versions, and roll a note back to a known-good state; for wider damage, restore the instance from a tested database and uploads backup. Confirm the revision and backup behavior on your exact deployment before relying on it.

Agent readiness verdict: limited to adequate — there is a documented API and Markdown is clean to generate, but permission granularity and audit depth are modest, so keep the action surface narrow and supervised.

## GDPR And Data Handling

- **Vendor jurisdiction:** HedgeDoc is a community-driven FOSS project with no single commercial vendor, forked from the HackMD/CodiMD Community Edition. If you buy third-party support or managed hosting, that provider becomes the contracting entity to vet.
- **EU data region:** entirely buyer-controlled. Because HedgeDoc is self-hosted with no vendor cloud, EU residency is whatever your deployment chooses.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting or support provider you use.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with any hosting provider in the chain.
- **Most important diligence action:** decide and document the hosting region, authentication model, backup location, and a tested export/restore before you put personal data into shared notes.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you the controller and processor, so patching, backups, and access reviews are your responsibility.

## Alternatives

- Consider a structured wiki or knowledge-base tool when you need page hierarchy, granular permissions, and review-and-publish workflows rather than real-time co-editing.
- Consider a managed SaaS notes or docs option when admin capacity is the real bottleneck and you would rather not run infrastructure.
- See the [scoring methodology](/methodology/) behind these judgments.
