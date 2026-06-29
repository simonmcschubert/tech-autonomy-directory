---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_chatgpt_team
layout: layouts/article.njk
eyebrow: Tool Profile
title: ChatGPT Team
summary: OpenAI's small-team ChatGPT tier (renamed ChatGPT Business in August 2025), with a shared workspace, admin console, and a no-training-on-your-data default, but no EU data residency on this plan.
best_for: Small European teams that want the leading general-purpose AI assistant in a shared workspace with light admin controls and a no-training default, and can accept US-default processing.
avoid_if: You need contractual EU data residency at rest, deep enterprise governance, or audit-grade controls, which sit on the Enterprise tier rather than Team.
permalink: false
source_ids:
  - source_chatgpt_team_overview_2026_06
seo:
  primary_query: ChatGPT Team review
  secondary_queries:
    - ChatGPT Team vs Business
    - ChatGPT Team for small business
    - ChatGPT Team data residency
  search_intent: comparison
  target_question: Is ChatGPT Team a good AI productivity tool for European SMBs?
  direct_answer: >-
    ChatGPT Team (renamed ChatGPT Business in August 2025) suits small European
    teams that want the leading general-purpose AI assistant in a shared
    workspace with admin controls and no training on business data by default.
    The catch for European buyers is that EU data residency at rest is not
    offered on this tier, only on Enterprise and Edu, so processing is largely
    US-default.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    ChatGPT Team, now branded ChatGPT Business, gives small teams a shared
    ChatGPT workspace at about $20 per user per month (annual billing, as of April 2026)
    with a no-training-on-your-data default, SAML SSO, and a public DPA. The key
    European trade-off is no EU data residency on this tier, which is reserved for
    Enterprise, Edu, and the API.
  follow_up_questions:
    - What is ChatGPT Team best for?
    - Does ChatGPT Team offer EU data residency?
    - How much does ChatGPT Team cost?
    - What is the difference between ChatGPT Team and ChatGPT Business?
---

## Short Answer

ChatGPT Team is OpenAI's small-team tier of ChatGPT: a shared workspace, an admin console, higher message limits than Plus, and a contractual default that OpenAI does not train on your business data. It launched in January 2024 and was renamed ChatGPT Business on 29 August 2025 (a name change only, no change to features or pricing at the time); you will see both names in the wild. For a European SMB it is the fastest way to give a whole team the leading general-purpose assistant with at least basic governance. The real catch is residency: EU data residency at rest is not available on this tier. OpenAI reserves it for Enterprise, Edu, and the API, so on Team your workspace content runs on OpenAI's default, largely US, infrastructure.

## Best For

Small European teams that want capable, general-purpose AI for drafting, research, analysis, and code help in one shared workspace, without standing up their own model infrastructure. The admin console handles member management, workspace-level settings, and the no-training default, which is enough governance for many SMBs that are not yet in a regulated data category. If your bottleneck is "give ten people a good assistant this week," Team clears it.

Pricing signal: as of 2 April 2026, ChatGPT Team / Business is about $20 per user per month billed annually, or $25 billed monthly, with a two-seat minimum (down from $25/$30 before the cut). That is a flat, predictable per-seat cost, well below Enterprise, which is quote-based and starts around a 150-seat minimum. SAML SSO is included at this price, but SCIM user provisioning is not (it lives on Enterprise, so deprovisioning on Business is manual); watch for the usual seat creep and for the pull toward Enterprise once you actually need EU residency, SCIM, RBAC, or audit logging.

## Avoid If

You need contractual EU data residency at rest, SCIM user provisioning, granular role-based administration (RBAC), or audit-grade logging. SAML SSO is now included on Business, but those four controls live only on ChatGPT Enterprise, and the residency gap is the single most important thing for European buyers to internalise: choosing Team is choosing the no-residency tier. Also avoid Team as a system of record. It is an assistant, not a data platform; anything you put in is a copy, not the master.

Setup burden is low: invite members, set the workspace policy, go. The lock-in is subtler. There is no scheduled backup or point-in-time restore, and exports come out as a conversation archive (JSON/HTML) rather than clean structured data, so your durable assets are the prompts, documents, and workflows you build elsewhere, not the chat history itself.

## Agent Fit

Delegatable actions: through the OpenAI API and connected automation (Zapier, Make, n8n), an agent can draft and summarise documents from approved inputs, and triage or classify inbound text such as support tickets or form submissions into structured fields. Both are safe to delegate when the inputs are scoped and the outputs land in a staging location, not a live customer channel.

Human approval trigger: require a person before anything the agent produces is sent externally or acted on with consequence, for example a customer-facing email, a published page, or a decision that moves money or changes a record. The assistant is fluent and confident, which is exactly why the approval gate has to be explicit rather than assumed.

Audit and recovery: the in-product audit trail on Team is limited, so put your logging in the orchestration layer. Log every API call, prompt, and response in your automation tool, keep agent outputs as drafts you can diff and discard, and rotate the API key if a run misbehaves. The chat workspace itself offers little rollback, so recovery depends on the controls you wrap around it.

Agent readiness verdict: adequate. The API and natural-language interface are strong, but audit logging is reserved for Enterprise and native permission granularity and reversibility are only partial on the Team tier, so production delegation needs guardrails you build, not ones the workspace provides.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. OpenAI OpCo, LLC is based in San Francisco. For EEA and Swiss customers the data controller is OpenAI Ireland Limited (Dublin) since 15 February 2024, which gives a European legal entity but does not change where Team-tier data is processed.
- **EU data region:** not available on ChatGPT Team / Business. EU data residency at rest is offered only on ChatGPT Enterprise, Edu, and the API. Team workspace content runs on OpenAI's default infrastructure.
- **DPA:** public and executable. OpenAI publishes a Data Processing Addendum and will execute one for ChatGPT Business, Enterprise, and API use.
- **Subprocessor list:** public, with a notification option for changes, at OpenAI's policies site.
- **Most important diligence action:** decide whether US-default processing is acceptable for the data your team will actually paste in; if EU residency is required, this tier does not provide it and you should evaluate Enterprise or the API with a Europe region instead.

This is not legal advice and does not certify GDPR compliance. A signed DPA and a no-training default reduce but do not remove the diligence work of mapping what personal data your team enters and where it is processed.

## Alternatives

- [Microsoft Copilot](/tools/microsoft-copilot/) — the stronger choice if you are Microsoft 365-centric and want AI inside the tools you already run, with Microsoft's enterprise data and residency commitments.
- ChatGPT Enterprise — the same model quality with EU data residency at rest, SCIM provisioning, RBAC, and audit-grade logging on top of the SAML SSO that Business already has, if residency and governance are dealbreakers and you can take quote-based pricing (typically a 150-seat minimum).
- Self-hostable or EU-hosted open-weight assistants if data sovereignty outranks raw model capability, accepting weaker general-purpose performance.
- See the [scoring methodology](/methodology/) behind these judgments.
