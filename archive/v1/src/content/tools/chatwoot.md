---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_chatwoot
layout: layouts/article.njk
eyebrow: Tool Profile
title: Chatwoot
summary: An open-source, MIT-licensed customer-support and live-chat platform that runs as US-hosted cloud or self-hosted, with a full API and agent-bot hooks for delegating triage.
best_for: Small European support teams that want an Intercom-style omnichannel inbox they can self-host for EU data residency, with a real API for automation.
avoid_if: Teams that need a polished, low-admin enterprise help desk out of the box, or that want EU-region cloud hosting without running their own servers.
permalink: false
source_ids:
  - source_chatwoot_overview_2026_06
seo:
  primary_query: Chatwoot review
  secondary_queries:
    - Chatwoot open source Intercom alternative
    - Chatwoot self-hosted support desk
    - Chatwoot for small business
  search_intent: comparison
  target_question: Is Chatwoot a good customer-support tool for European SMBs?
  direct_answer: >-
    Chatwoot is worth shortlisting for European SMBs that want an open-source,
    self-hostable live-chat and support inbox with a full API for automation.
    The catch is hosting: its managed cloud runs in the United States on AWS,
    so EU data residency means self-hosting and owning the maintenance. Triage
    can be delegated to an agent, but customer-facing AI replies need human
    approval.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Chatwoot is an MIT-licensed, open-source customer-support platform (live
    chat, shared inbox, omnichannel) launched in 2017 with ~33.7k GitHub stars.
    Self-host it for EU data residency, because the managed cloud is US-hosted.
    A strong API and agent-bot hooks make triage delegable, but customer replies
    need human sign-off.
  follow_up_questions:
    - What is Chatwoot best for?
    - Is Chatwoot open source and self-hostable?
    - Where does Chatwoot cloud store data?
    - What should European SMBs verify before using Chatwoot?
---

## Short Answer

Chatwoot is an open-source customer-support platform: live chat, a shared team inbox, and omnichannel routing (email, social, WhatsApp) positioned as an alternative to Intercom and Zendesk. Launched in 2017 and carrying roughly 33,700 GitHub stars, its core is MIT-licensed and you can run it as managed cloud or self-host it. For a European SMB, the appeal is a familiar support workflow you can actually own. The catch is geography and licensing: the managed cloud is hosted in the United States on AWS, so EU data residency means self-hosting, and the parts of the product behind SSO/SAML and SLAs live in a separately licensed `enterprise/` directory, not the MIT core.

## Best For

Small European support teams that want an Intercom-style inbox without Intercom's pricing or its closed hosting model. Chatwoot fits when you have someone who can run a Rails app (or pay a managed host to), and when you want the option to keep customer conversations on EU infrastructure you control. The full Application API and agent-bot webhooks make it a genuine automation platform, not just a chat widget.

Pricing signal: the self-hosted Community Edition is free forever on your own infrastructure. Managed cloud runs Free (Hacker, up to 2 agents, 500 conversations/month), Startups at $19 per agent/month, Business at $39, and Enterprise at $99, all billed annually. Captain AI credits are bundled (300/500/800 per month by tier) and overage is $20 per 1,000 credits. The cost cliff to watch is agents: Chatwoot prices per seat, so a growing support team scales linearly, and SSO/SAML only appears on the $99 Enterprise tier (cloud or self-hosted).

## Avoid If

Teams that want a turnkey, low-admin enterprise help desk with deep reporting, mature CSAT/SLA tooling, and a vendor support line on day one. Chatwoot's polish and reporting depth trail the proprietary incumbents, and several governance features sit in the paid Enterprise edition. Avoid it for regulated or business-critical support until you have tested export, restore, and permission boundaries on real conversations.

Setup burden depends on the path. The managed cloud is a quick start but lands your data in the US. Self-hosting for EU residency is real work: a Rails/Postgres/Redis stack, upgrades, backups, monitoring, and security patching all become your team's job. Lock-in is low on data (MIT core, CSV contact export, full API read access), but high on operational habits once your routing rules and automations are tuned.

## Agent Fit

Delegatable actions: an agent can triage and route incoming conversations into the right team or inbox based on content, and draft replies from approved knowledge-base articles into a pending/queued state, all through the Application API and agent-bot webhooks. Both are well-suited because Chatwoot fires signed webhooks on new conversations and messages and exposes contacts, conversations, and messages over the API.

Human approval trigger: require a person to sign off before any customer-facing AI reply is actually sent, before merging or editing contact identity, and before bulk-closing or reassigning conversations. The agent-bot model already supports a "pending" handoff state, so wire approval into that boundary rather than letting a bot send directly.

Audit and recovery: after a questionable run, review conversation transcripts, assignment and status changes, automation-rule history, and contact edits. Self-hosting gives you direct database and attachment access plus your own backups for a real rollback; on cloud, pull a fresh CSV/API export and rotate the bot's access token. Every workflow you expand should have a named owner and a tested restore path first.

Agent readiness verdict: adequate-to-strong for agent-assisted triage and drafting, because the API, webhooks, and pending-handoff model are genuinely built for it; but limited for autonomous customer-facing sending, which should stay human-approved. Treat Captain AI (the built-in assistant) as a feature, not as evidence of agent governance.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Chatwoot, Inc. is a Delaware corporation registered in California (San Francisco), with development through Chatwoot Private Limited in India. Treat it as a non-EU vendor with sub-processing across the US and India.
- **EU data region:** the managed cloud is hosted in the US on AWS; the privacy policy states data is stored and processed on US servers. EU residency is achievable only by self-hosting on your own EU infrastructure.
- **DPA:** available on request. Chatwoot states GDPR alignment, SOC 2 Type II, and an Article 27 EU representative (Instant EU GDPR Representative Ltd.). Request and sign the DPA before processing personal data on cloud.
- **Subprocessor list:** published via the Chatwoot Trust Center (trust.chatwoot.com). Confirm the current list covers your data flows before committing.
- **Most important diligence action:** if EU data residency matters, self-host in your own EU region rather than using the US cloud; if you stay on cloud, get the signed DPA, the subprocessor list, and the US-transfer mechanism in writing first.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Zammad](/tools/zammad/) — a German, AGPL-licensed help desk if you want a ticketing-first tool with a clearer EU jurisdiction story than US-hosted Chatwoot cloud.
- [FreeScout](/tools/freescout/) — a lighter, free, self-hosted shared-inbox alternative if you mainly need email support and want minimal infrastructure.
- Intercom — the polished proprietary incumbent if integration depth, reporting, and managed reliability matter more than self-hosting and data ownership.
- See the [scoring methodology](/methodology/) behind these judgments.
