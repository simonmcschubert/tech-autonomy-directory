---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_synapse
layout: layouts/article.njk
eyebrow: Tool Profile
title: Synapse
summary: The reference open-source Matrix homeserver, maintained by Element under AGPLv3, for teams that want to self-host federated, end-to-end-encrypted messaging instead of renting a chat SaaS.
best_for: Technical European teams that want to own their messaging infrastructure on EU-controlled hosting and can staff the operations it requires.
avoid_if: Teams that want a polished, ready-to-use chat product without running and maintaining a server.
permalink: false
source_ids:
  - source_synapse_overview_2026_06
seo:
  primary_query: Synapse review
  secondary_queries:
    - Synapse Matrix homeserver review
    - Synapse self hosted chat
    - Synapse for small business
  search_intent: comparison
  target_question: Is Synapse a good self-hosted messaging server for European SMBs?
  direct_answer: >-
    Synapse is the reference Matrix homeserver, maintained by Element under AGPLv3, and it is worth shortlisting for European SMBs that want to self-host federated, end-to-end-encrypted messaging on EU infrastructure they control. The catch is operations: the software is free, but you own upgrades, scaling, backups, and restore tests. It fits teams with real sysadmin capacity, not those wanting a turnkey chat product.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Synapse is the leading open-source Matrix homeserver, AGPLv3-licensed and maintained by Element, used by governments such as France's Tchap and Germany's Bundeswehr. Self-hosting gives real EU data control, but you must own the operations; managed EMS hosting brings Element (UK) in as vendor.
  follow_up_questions:
    - What is Synapse best for?
    - Is Synapse self-hostable and suitable for European SMBs?
    - Where is Synapse data stored and who maintains it?
    - What should European SMBs verify before using Synapse with personal data?
---

## Short Answer

Synapse is the reference homeserver for Matrix, the open standard for decentralised, end-to-end-encrypted messaging. Written in Python and Rust, it is maintained by Element (Element Creations Ltd) and dual-licensed: free under AGPLv3, or under a paid Element commercial licence. Run it yourself and you get federated chat, voice, and video that you fully control — the same software behind France's Tchap (around 360,000 monthly active users) and Germany's Bundeswehr messenger.

For a European SMB the appeal is sovereignty without a closed SaaS: your messages, users, and media sit on infrastructure you choose, in an EU region if you want. The catch is that Synapse is a server, not a product. You own the upgrades, the PostgreSQL database, the scaling, the backups, and the restore tests. Control is only worth it if someone on your side actually does that work.

## Best For

Technical European teams that want to own their real-time communications and have, or can contract, the operations capacity to run a server properly. Synapse fits when data residency and avoiding a US chat vendor are real requirements, when you want federation with partners or other public bodies, and when you can keep upgrades and backups boring enough to test.

Pricing signal: the AGPLv3 build is free to self-host, with clients like Element App also free. Element's managed Element Server Suite (ESS) has a free Community edition for non-professional use; the commercial ESS Pro / Enterprise tier is per-seat with a 100-user minimum (price on application), and the air-gapped Sovereign tier is priced per deployment. The free licence is a control signal, not a low-cost signal once you count hosting, admin time, and support.

## Avoid If

Teams that want a chat tool that just works on day one. Synapse is operationally heavy: initial setup, federation tuning, media storage, database maintenance, and security patching are ongoing jobs. Avoid it when nobody is clearly accountable for updates, access reviews, and restore testing — an unmaintained homeserver is a liability, not a sovereignty win.

Setup burden is high relative to SaaS chat. Lock-in, by contrast, is low: Matrix is an open protocol and the code is AGPL, so you are not trapped in a proprietary format. But portability is operational — there is no vendor one-click export, so migration means backing up PostgreSQL plus the media store and standing up a new instance yourself.

## Agent Fit

Delegatable actions: through the Synapse Admin API, an agent can provision and deactivate user accounts during onboarding and offboarding, and run room moderation or cleanup tasks such as listing rooms a user belongs to, removing spam rooms, or purging old history to reclaim disk. Scope its admin access token tightly and keep destructive calls behind review.

Human approval trigger: require a person to approve any account deactivation, room deletion, or purge-history call, and any change to federation or server-wide retention policy. Purges are not reversible — once history is purged, users cannot page back to it — so that boundary prevents an agent from causing silent, unrecoverable data loss.

Audit and recovery: Synapse writes server logs and the Admin API exposes user and room state, so you can reconstruct what changed. Recovery, though, lives in your discipline: a destructive admin action is rolled back only from a recent, tested PostgreSQL-plus-media backup. After a bad run, identify the affected users or rooms in the logs, restore from backup if needed, and narrow the agent's token before re-enabling.

Agent readiness verdict: adequate for self-hosted user and room administration via the Admin API, but limited for production delegation until you have tested token scoping, logging, and your restore path on a real instance. The Admin API is the action surface; the backup is your only undo.

## GDPR And Data Handling

- **Vendor jurisdiction:** Synapse is maintained and dual-licensed by Element Creations Ltd, a UK company (registered office 10 Queen Street Place, London EC4R 1AG) with subsidiaries in France and Germany. Pure self-hosted AGPL use has no vendor counterparty; the commercial licence and managed EMS hosting make Element a UK-based processor.
- **EU data region:** self-hosting lets you keep all data in an EU region you control. Element's managed EMS hosting runs on AWS with selectable regions (admin in Amsterdam, deployment in Stockholm) and offers air-gapped/sovereign deployments — confirm the exact region in writing on the plan you buy.
- **DPA:** no standalone DPA was public at review time; Element's privacy policy references an Element Data Processing Agreement, so request it before using managed hosting or the commercial licence with personal data. Pure self-hosting needs no vendor DPA, but any host or support provider you use does.
- **Subprocessor list:** no dedicated public list was found; Element's privacy policy names processors including AWS, Cloudflare, Stripe, Twilio, and LiveKit. Ask for the current list for any managed plan.
- **Most important diligence action:** decide your path first. If sovereignty is the goal, self-host in EU infrastructure you control and own the backups; if you use Element's managed EMS, get the DPA, subprocessor list, and confirmed data region in writing before any personal data lands.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [Rocket.Chat](/tools/rocket-chat/) — another open-source, self-hostable team-chat server with a more product-like, out-of-the-box experience and a clearer admin console, if you do not need Matrix federation or end-to-end encryption as the priority.
- Mattermost — a mature self-hosted Slack alternative with strong enterprise admin and integrations, if you want polished collaboration over an open federated protocol.
- Managed Element / EMS hosting — the same Synapse software run by Element when your bottleneck is operations capacity rather than the desire to self-host.
- See the [scoring methodology](/methodology/) behind these judgments.
