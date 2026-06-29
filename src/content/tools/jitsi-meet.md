---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_jitsi_meet
layout: layouts/article.njk
eyebrow: Tool Profile
title: Jitsi Meet
summary: An Apache-licensed, self-hostable video meeting platform maintained by 8x8, with a free public instance, a managed JaaS API option, and ephemeral rooms that leave little data behind.
best_for: European teams that want to run or embed video meetings on infrastructure they control, with no per-seat licence and no account required for participants.
avoid_if: Teams that need polished webinars, attendee registration, persistent rooms, and deep admin reporting without standing up and operating their own infrastructure.
permalink: false
source_ids:
  - source_jitsi_meet_overview_2026_06
seo:
  primary_query: Jitsi Meet review
  secondary_queries:
    - Jitsi Meet open source review
    - Jitsi Meet self hosted for business
    - Jitsi as a Service pricing
  search_intent: comparison
  target_question: Is Jitsi Meet a good communication and meetings tool for European SMBs?
  direct_answer: >-
    Jitsi Meet is a strong shortlist pick for European SMBs that want self-hostable or embeddable video meetings with no per-seat licence and ephemeral rooms that leave little personal data behind. It fits teams able to run infrastructure or use the JaaS API; it is a weaker fit if you need webinars, registration, and admin reporting out of the box. The real catch is that self-hosting moves scaling, backups, and patching onto your team.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Jitsi Meet is an Apache-2.0, self-hostable video conferencing platform maintained by 8x8. It is a good fit for European SMBs that want control over meeting infrastructure and minimal data retention, but self-hosting puts scaling, backups, and patching on your team, and the managed JaaS option is contracted with a US-headquartered processor.
  follow_up_questions:
    - What is Jitsi Meet best for?
    - Is Jitsi Meet free and open source?
    - Where is Jitsi Meet data stored?
    - What should European SMBs verify before using Jitsi as a Service?
---

## Short Answer

Jitsi Meet is an open-source video conferencing platform, licensed under Apache-2.0 and maintained by 8x8, the US company that bought Jitsi from Atlassian in 2018. You can use it three ways: the free public instance at meet.jit.si (no account, ephemeral rooms), a self-hosted deployment you run yourself, or Jitsi as a Service (JaaS), the managed API-and-iframe product 8x8 sells. For a European SMB, the appeal is genuine control over a category that is otherwise dominated by US SaaS defaults, plus a privacy posture where rooms are destroyed when the last participant leaves. The catch is operational: the media server (an SFU) is resource-hungry, and self-hosting moves scaling, upgrades, backups, and patching onto your team. With roughly 29,500 GitHub stars and an actively-funded custodian, the project itself is not a maintenance risk; your own deployment might be.

## Best For

European teams that want to run or embed video meetings on infrastructure they choose, without paying per seat and without forcing participants to create accounts. Two profiles fit well: an SMB that self-hosts to keep meeting media inside an EU region it controls, and a product or services team that embeds video into its own app via the JaaS iframe and API. Because rooms are ephemeral, there is very little persistent personal data to govern, which is a real privacy advantage over tools that retain meeting history by default.

Pricing signal: self-hosting carries no licence fee (Apache-2.0) and meet.jit.si is free with no account. Managed JaaS uses a monthly-active-user model: a free Developer tier (25 MAU), Basic at $99/month (300 MAU), Standard at $499/month (1,500 MAU), Business at $999/month (3,000 MAU), and custom Enterprise above that. Overage is $0.99 per MAU and recording adds $0.01 per minute. The free licence is a control signal, not proof of lower total cost once you count hosting and admin time.

## Avoid If

Teams that need polished webinar production, attendee registration, persistent named rooms, breakout-heavy facilitation, and deep admin reporting out of the box. Jitsi does the core meeting well, but it is a meeting tool, not an events platform, and the management chrome around it is thinner than Zoom or Teams. Also avoid pure self-hosting if nobody on the team will own security patching, capacity planning, and restore testing; an under-maintained SFU is its own risk.

Setup burden: meet.jit.si and JaaS are minutes to start. A self-hosted deployment is medium-to-high effort, and scaling beyond a handful of concurrent meetings needs real WebRTC and infrastructure competence. Lock-in is low on the data axis because rooms are ephemeral and there is no large content database to migrate, but JaaS integration code (JWT auth, webhook handlers, iframe embedding) is specific to 8x8 and would need rework if you moved to self-hosting.

## Agent Fit

Delegatable actions: with JaaS, an agent can mint short-lived JWT meeting tokens and generate or share join links for a scheduled session, and it can consume the `RECORDING_UPLOADED` and `TRANSCRIPTION_UPLOADED` webhooks to fetch a recording or transcript and route it into your notes or CRM. On self-hosted Jitsi, an agent can drive the iframe/external API to start, configure, or end a meeting programmatically. Keep these scoped to specific room name patterns and tenants.

Human approval trigger: require a person to approve before enabling cloud recording or transcription for a meeting (both have privacy and consent implications, and transcription routes audio to a third-party speech service), and before changing participant roles to moderator. Those are the points where an automated action can create a compliance or trust problem silently.

Audit and recovery: JaaS surfaces in-meeting events (`ROLE_CHANGED`, recording and transcription events) via webhooks, so log every agent-triggered token and webhook for review. Recovery is unusual here: because rooms are ephemeral there is rarely state to roll back, but you can revoke the API key, rotate the JWT signing key, and disable the affected webhook endpoint to stop a misbehaving integration immediately. Self-hosted recovery depends on your own backups of recordings and config.

Agent readiness verdict: adequate. The JaaS webhook and JWT surface is well-documented and genuinely automatable, and the ephemeral model limits blast radius, but the lack of bulk operations, persistent records, and fine-grained audit logs keeps this below "strong" for production delegation.

## GDPR And Data Handling

- **Vendor jurisdiction:** Jitsi is an Apache-2.0 project maintained by 8x8, Inc., a Delaware-incorporated, Campbell (California) company (NASDAQ: EGHT). Self-hosting involves no vendor relationship; meet.jit.si and JaaS are operated by 8x8, a US-headquartered processor.
- **EU data region:** self-hosting lets you pin media and signaling to an EU region you control. JaaS runs on 8x8's global datacenters and an EU-pinned region is not clearly documented for JaaS specifically; confirm in writing before processing personal data on the managed service.
- **DPA:** 8x8 publishes its data processing terms through its legal hub and has a Data Protection Officer (dpo@8x8.com). Self-hosting needs no DPA; JaaS use does, so obtain the executed addendum.
- **Subprocessor list:** 8x8 maintains a published subprocessor list via its support portal. Note that JaaS transcription routes audio to Google Cloud Speech-to-Text, which is a subprocessor decision worth confirming.
- **Most important diligence action:** decide your deployment model first. If residency matters, self-host in your own EU infrastructure; if you use JaaS, get the DPA, the current subprocessor list, and the meeting/recording data region in writing before going live.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for scaling, backups, patching, and access reviews.

## Alternatives

- [Element / Matrix](/tools/element-matrix/) — if you want self-hostable, end-to-end-encrypted messaging with voice and video in one federated stack rather than meetings alone.
- [Nextcloud](/tools/nextcloud/) Talk — if you already run Nextcloud and want integrated calls and chat without a separate video deployment, at the cost of Jitsi's standalone meeting polish at scale.
- Managed SaaS such as Zoom or Microsoft Teams — if attendee registration, webinars, and admin reporting matter more than self-hosting and ephemeral-by-default privacy.
- See the [scoring methodology](/methodology/) behind these judgments.
