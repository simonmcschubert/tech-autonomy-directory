---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_etherpad
layout: layouts/article.njk
eyebrow: Tool Profile
title: Etherpad
summary: A mature, self-hosted real-time collaborative pad editor for European SMBs that want quick shared drafting under their own control — not a structured knowledge base.
best_for: Teams that want self-hosted real-time pads for shared notes, meeting minutes, and quick drafting.
avoid_if: Teams that need a structured, searchable knowledge base or wiki with permissions and page hierarchy.
permalink: false
source_ids:
  - source_etherpad_overview_2026_06
seo:
  primary_query: Etherpad for small business
  secondary_queries:
    - Etherpad self hosted collaborative editor
    - Etherpad open source review
    - Etherpad GDPR EU hosting
  search_intent: comparison
  target_question: Is Etherpad a good collaborative documents tool for European SMBs?
  direct_answer: >-
    Etherpad is a good fit for European SMBs that want lightweight, self-hosted real-time pads for shared notes, minutes, and quick drafting under their own control. It is Apache-2.0, runs on Node.js, and has no vendor cloud, so EU residency is your decision. It is the wrong tool if you need a structured, searchable knowledge base or wiki.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Etherpad is a mature, self-hosted, Apache-2.0 real-time pad editor with built-in export and an HTTP API; buyers own hosting, backups, and EU residency, and it is not a structured knowledge base.
  follow_up_questions:
    - What is Etherpad best for?
    - Is Etherpad self-hostable and good for European SMBs?
    - Does Etherpad replace a wiki or knowledge base?
    - Who governs Etherpad?
    - What should a buyer verify before using Etherpad with personal data?
---

## Practical Take

Etherpad is the right call for a European SMB that wants quick, real-time shared editing it fully controls, and the wrong call for a team shopping for a wiki or knowledge base. It is an [Etherpad Foundation](https://etherpad.org) project under Apache-2.0 — code Google open-sourced in 2009 after the AppJet team launched it in 2008 — maintained since by a volunteer community under the Software Freedom Conservancy. There is no vendor-operated cloud. You run it on Node.js yourself, so where the pads live is your decision, not a vendor's.

## Short Answer

Etherpad wins at one job and does it well: many people typing into the same pad at once, with live cursors, color-coded authorship, and full revision history. That makes it strong for meeting minutes, brainstorming, shared drafting, and quick handoff notes. It bites the moment a team expects it to behave like a knowledge base — there is no page hierarchy, no real search across pads, no structured spaces, and no native permissions model beyond pad-level access. Treat it as a fast shared scratchpad, not the place your documentation lives long-term.

## Best For

Small European teams and IT generalists who want self-hosted collaborative pads for notes, minutes, agendas, and live drafting, and who can run a Node.js service. It is most useful when one person owns where the runtime is hosted, who can reach it, how the database is backed up, and how restores are tested.

Pricing signal: the software is free under Apache-2.0. There are no seats, tiers, or per-pad metering. Your real cost is hosting plus operating time — a small VPS or even a Raspberry Pi is enough to start, which keeps the cash cost low and the operational cost honest.

## Avoid If

Teams that need a structured, searchable knowledge base, a wiki with nested pages and granular permissions, or vendor-managed compliance paperwork. For that, look at a documentation-first tool. If you want collaborative Markdown notes that read more like documents, the related [HedgeDoc profile](/tools/hedgedoc/) is the closer comparison.

Also avoid it when nobody owns security updates, access reviews, and restore testing. There is no DPA to sign and no subprocessor list to review, because there is no vendor cloud — that control comes with paperwork and patching you produce yourself.

Setup burden needs admin ownership: install Node.js (recent versions require Node 24+), secure the editor, choose and back up a database, and keep the runtime patched. The non-obvious trade-off is the plugin ecosystem — the 200+ community plugins extend Etherpad far beyond plain pads, but plugin quality and maintenance vary, and a stale plugin can become a dependency you have to remove later.

Lock-in is low. Full data export is built in, pads come out as HTML and plain text, and the HTTP API can pull content and revisions, so moving off Etherpad is mostly a content-migration job rather than a rebuild.

## Agent Fit

Delegatable actions: through the documented HTTP API, an agent can create a pad and seed it with approved text (`createPad` plus `setText`/`setHTML`), and it can pull a pad's current content or a specific revision as HTML or plain text to summarize or file elsewhere. Keep these flows narrow, with scoped API keys and a fixed set of target pads.

Human approval trigger: require approval before an agent overwrites an existing pad's contents or deletes pads, because `setText` replaces a pad wholesale and a bad write can clobber live collaborative work in one call.

Audit and recovery: after a questionable run, inspect the pad's revision history and changesets — Etherpad retains them server-side — and restore a previous revision through the API or UI. Back that with a tested database backup so a deletion or mass overwrite is recoverable, and narrow the API key's reach before re-enabling the workflow.

Agent readiness verdict: adequate for narrow agent use — the HTTP API with its OpenAPI definition gives stable, documented action surfaces for pad and revision management — but there are no webhooks, so event-driven triggering and all governance, logging, and rollback depend on how you operate the instance.

## GDPR And Data Handling

- **Vendor jurisdiction:** the project is governed by the Etherpad Foundation, a volunteer community operating under the US-based Software Freedom Conservancy. There is no single commercial vendor; if you buy third-party support or managed hosting, that provider becomes the contracting entity to vet.
- **EU data region:** entirely buyer-controlled. Because Etherpad is self-hosted with no project cloud, EU residency is whatever your deployment and database choose.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with any hosting or support provider.
- **Most important diligence action:** decide and document the database choice, backup location, export/restore test, and who owns security patching before you put personal data into a pad.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller and processor, so backups, patching, and access reviews are your responsibility.

## Alternatives

- [HedgeDoc](/tools/hedgedoc/) — a self-hosted, Markdown-based collaborative editor if you want notes that read more like structured documents.
- Consider a dedicated wiki or knowledge base tool when search, page hierarchy, and granular permissions matter more than live co-editing.
- See the [scoring methodology](/methodology/) behind these judgments.
