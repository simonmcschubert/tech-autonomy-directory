---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_cryptpad
layout: layouts/article.njk
eyebrow: Tool Profile
title: CryptPad
summary: An end-to-end-encrypted, open-source collaborative office suite from a French vendor, useful for European teams handling sensitive documents where a zero-access server matters more than ecosystem depth.
best_for: Small European teams that need private, end-to-end-encrypted collaborative docs, sheets, forms, and files and value a French vendor with EU hosting.
avoid_if: Teams that need Microsoft 365 or Google Workspace-level admin, email, identity, and integration depth, or heavy server-side automation.
permalink: false
source_ids:
  - source_cryptpad_overview_2026_06
seo:
  primary_query: CryptPad review
  secondary_queries:
    - CryptPad privacy workspace review
    - CryptPad for small business
    - CryptPad open source office suite
  search_intent: comparison
  target_question: Is CryptPad a good workspace suite for European SMBs?
  direct_answer: >-
    CryptPad fits European SMBs that need private, end-to-end-encrypted collaborative docs, sheets, and forms from a French vendor with EU hosting. The server stores ciphertext it cannot read, so privacy is genuinely strong. Avoid it if you need Microsoft 365 or Google Workspace-level admin, email, identity, and integration depth, or heavy server-side automation.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    CryptPad is a privacy-first, end-to-end-encrypted office suite from French vendor XWiki SAS, strongest for sensitive documents and weakest where ecosystem depth or server-side automation is the priority.
  follow_up_questions:
    - What is CryptPad best for?
    - Is CryptPad open source and self-hostable?
    - Does end-to-end encryption limit automation and agents in CryptPad?
    - What should European SMBs verify before using CryptPad?
---

## Practical Take

CryptPad is the right call when the document itself is the sensitive thing and you would rather the server never be able to read it. It is an open-source, end-to-end-encrypted office suite (docs, sheets, forms, kanban, code, presentations, whiteboard, plus a CryptDrive) built by XWiki SAS, a Paris-based company that has shipped open-source software since 2004. That combination, a French vendor, EU hosting, and a zero-access server, is one of the cleaner privacy-and-jurisdiction stories available in this category.

The honest trade-off is that encryption is also the ceiling. Because content is decrypted only in the browser, the server cannot index, transform, or process it, which rules out most server-side automation, deep search, and rich third-party integrations you would take for granted in Google Workspace. CryptPad is also lighter than a full suite: no email, no identity platform, no sprawling app marketplace. For many small European teams that restraint is the point; for others it is a dealbreaker.

### Self-host or hosted

You can self-host the AGPL-3.0-licensed code (Docker images are published) and own residency, backups, and upgrades outright, or use a managed option. The public instance at cryptpad.fr is run by XWiki SAS and hosted in France on OVHcloud; XWiki also sells a managed CryptPad Cloud (GDPR and BSI C5 claimed, 50% NGO and education discount). Self-hosting trades a free licence for real operational ownership: patching, monitoring, backups, and recovery become your job unless a provider takes them. Budget admin time honestly before treating "free" as cheap.

### Agent Fit

Delegatable actions: an agent can draft internal document text from approved prompts and tidy CryptDrive folder structure when inputs and destinations are tightly scoped. Prefer queued or draft changes over direct writes.

Approval triggers: require a human before sharing any encrypted document externally, changing access rights, or deleting shared folders, those are the irreversible, data-exposing moves.

Audit and recovery: after a bad run, review share links, document ownership, folder state, and your most recent backup; a named owner and a tested restore should exist before you widen the workflow.

Readiness verdict: limited. The end-to-end encryption that makes CryptPad trustworthy also means there is little server-side surface for agents to act on, which is acceptable, even desirable, for genuinely sensitive work.

### GDPR And Data Handling

- Vendor jurisdiction: XWiki SAS, France (EU).
- EU data region: cryptpad.fr and managed CryptPad Cloud are hosted in France on OVHcloud; self-hosting lets you control residency directly.
- DPA: no public Data Processing Agreement was found at review time; request one for any managed plan before handling personal data.
- Subprocessor list: not published; ask for the current list for the hosted offering (OVHcloud is the stated hosting partner).
- Most important diligence action: confirm your hosting model and, for managed use, get the DPA, subprocessor list, and recovery terms in writing; for self-hosting, document who owns backups and patching.

The strongest point here is structural: end-to-end encryption means the server holds ciphertext it cannot read, so the provider's access to content is minimal by design. That is a meaningful privacy posture, not a compliance guarantee. This is not legal advice and does not certify GDPR compliance.

The non-obvious trade-off worth weighing: the same encryption that gives you a near-zero-access server also closes off the automation and integration surface most teams use to make a suite productive. You are choosing privacy over connectivity, deliberately.

## Alternatives

- [Nextcloud](/tools/nextcloud/) — a broader self-hostable workspace and file platform when you want richer apps and integrations and can accept that files are not end-to-end encrypted by default.
- Google Workspace or Microsoft 365 — when ecosystem depth, email, identity, and automation matter more than a zero-access server.
- See the [scoring methodology](/methodology/) behind these judgments.
