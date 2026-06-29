---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_help_scout
layout: layouts/article.njk
eyebrow: Tool Profile
title: Help Scout
summary: An email-first, SMB-friendly helpdesk built around a calm shared inbox and help centre, strong for small support teams but a US-hosted vendor with no EU data region.
best_for: Small European support teams that want a simple, email-first shared inbox and help centre with low admin and a gentle learning curve.
avoid_if: You need heavy multi-channel ticketing at scale, strict EU data residency, or self-hosting.
permalink: false
source_ids:
  - source_help_scout_overview_2026_06
seo:
  primary_query: Help Scout support
  secondary_queries:
    - Help Scout review
    - Help Scout vs Zendesk
    - Help Scout for European SMBs
  search_intent: comparison
  target_question: Is Help Scout a good customer support tool for European SMBs?
  direct_answer: >-
    Help Scout suits small European teams that want a simple, email-first shared
    inbox and help centre with low admin: lighter than Zendesk, friendlier than
    Intercom. The real catch is sovereignty: Help Scout, PBC is a US vendor
    hosting on AWS in the United States with no EU data region, so EU-residency
    needs rest on its public DPA, SCCs, and EU representative, not localisation.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Help Scout is an email-first SMB helpdesk centred on a shared inbox and help
    centre, lighter than Zendesk. It is a US vendor (Help Scout, PBC) hosting on
    AWS in the US with no EU data region, so EU teams rely on its public DPA,
    SCCs, and appointed EU representative rather than data residency.
  follow_up_questions:
    - What is Help Scout best for?
    - How does Help Scout compare with Zendesk?
    - Is Help Scout suitable for EU teams that need data residency?
    - What can a support agent safely automate in Help Scout?
---

## Short Answer

Help Scout is an email-first helpdesk built around a shared inbox, a help centre (Docs), and light automation. Founded in 2011, it now reports powering over 12,000 customer-facing teams, and it has earned its reputation as the calm, low-admin choice for small support teams: less machinery than Zendesk, less chat-bot pressure than Intercom, with a short learning curve. For a small European team that mostly does email support, that simplicity is the whole point. The catch is sovereignty and ceiling. Help Scout, PBC is a US vendor hosting on AWS in the United States with no EU data region and no self-hosting option, and its lightweight model shows its limits once you need heavy multi-channel ticketing, deep routing, or enterprise admin.

## Best For

Small European teams whose support is mostly email plus a help centre, and who want agents productive in a day rather than a quarter. The shared-inbox model treats conversations like email threads rather than tickets, which fits teams that value a human tone over queue mechanics. Docs gives you a self-service knowledge base without a separate tool, and workflows cover the common automations (assign, tag, route) without a rules engine you need to staff.

Pricing signal: there is a Free plan (up to 5 users, 1 inbox, 1 Docs site), then Standard at $25, Plus at $45, and Pro at $75 per user per month on monthly billing (annual is about 16% cheaper). Watch the cost cliffs: extra inboxes are $10/month each, extra Docs sites $20/month each, SSO/SAML is a paid add-on on Standard and Plus but bundled into Pro, the Pro plan carries a 10-seat minimum, and AI Answers (the customer-facing bot) bills usage-based at $0.75 per resolution on top of seats after a 3-month free trial that makes the running cost easy to under-estimate.

## Avoid If

You need omnichannel ticketing at scale, sophisticated SLA and routing logic, or enterprise-grade admin and reporting; Help Scout deliberately stays lighter than Zendesk and Freshdesk, and that ceiling is real. Also avoid it if EU data residency is a hard requirement: there is no EU region and no self-hosting, only US AWS hosting with transfer-based safeguards.

Setup burden is genuinely low: connecting a mailbox and inviting agents is a same-day task, and migration in is well-trodden. The harder part is migration out. There is no one-click full-account export, so the durable exit path for conversation history is the Inbox API (OAuth, 48-hour tokens, plan-based rate limits) and the Docs API for knowledge-base articles. Treat that as an engineer-led extraction and test it on real data before you depend on it.

## Agent Fit

Delegatable actions: an agent can triage and tag incoming conversations and route them to the right inbox or assignee using the Inbox API and workflows, and it can generate a reply draft (Help Scout's own AI Drafts feature can drop a ready-to-edit draft into the queue) so a human only edits and sends. Both are well-suited to API or webhook orchestration and keep the agent on safe, reversible ground.

Human approval trigger: require a person to review and send any customer-facing reply, and to approve bulk actions such as mass-closing, merging, or deleting conversations, or publishing or editing Docs articles. Help Scout's native AI is built to draft and answer, not to act autonomously, which is the right default; preserve that human-in-the-loop boundary for anything an agent generates.

Audit and recovery: conversations keep a visible thread history with notes and assignment changes, and per-user permissions limit blast radius, but audit-log depth is partial and there is no native restore. After a questionable agent run, review recently modified conversations, tags, and Docs edits, and rely on a recent API-based export as your rollback evidence rather than a built-in undo.

Agent readiness verdict: adequate. A clean REST API, OAuth, webhooks, and structured conversation data make draft-and-triage delegation practical today, but thin audit logging, no sandbox, and no native bulk-undo mean you should keep agents to reversible, human-approved steps rather than autonomous sending.

## GDPR And Data Handling

- **Vendor jurisdiction:** Help Scout, PBC, a US public benefit corporation headquartered in Boston, Massachusetts. It has appointed the European Data Protection Office (EDPO) as its Article 27 GDPR representative in the EU.
- **EU data region:** none. Data is hosted on AWS in the United States, and the DPA permits processing in the US and anywhere Help Scout or its subprocessors operate. There is no EU residency option and no self-hosting.
- **DPA:** public and self-serve. Help Scout publishes a Data Processing Amendment incorporating EU Standard Contractual Clauses and a UK addendum, but states it cannot sign custom DPAs.
- **Subprocessor list:** public at helpscout.com/company/legal/sub-processors, with 10 days' notice of changes; it includes AWS plus US machine-learning subprocessors (Google, Anthropic, OpenAI).
- **Most important diligence action:** if EU data residency is non-negotiable, Help Scout cannot meet it; otherwise, confirm the current DPA, SCCs, and subprocessor list cover your data, and check whether routing customer content through US AI subprocessors fits your privacy posture before enabling AI features.

This is not legal advice and does not certify GDPR compliance. US hosting with SCC-based transfers can be acceptable for many SMBs, but residency-sensitive or regulated workloads need their own review.

## Alternatives

- [Zendesk](/tools/zendesk/) — the heavier, omnichannel incumbent if you need deep ticketing, SLA, and routing at scale, at the cost of Help Scout's simplicity and lower admin.
- [Chatwoot](/tools/chatwoot/) — open-source and self-hostable, the stronger choice if EU data residency or full data ownership is a hard requirement.
- [Crisp](/tools/crisp/) — an EU-headquartered option to weigh if you want a non-US vendor with chat and shared-inbox support.
- See the [scoring methodology](/methodology/) behind these judgments.
