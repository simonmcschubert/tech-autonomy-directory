---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_microsoft_copilot
layout: layouts/article.njk
eyebrow: Tool Profile
title: Microsoft Copilot
summary: Microsoft's AI assistant embedded across Microsoft 365, strongest when the work and data already live in Word, Excel, Outlook, and Teams inside the Microsoft compliance boundary.
best_for: Microsoft 365 organisations that want AI assistance inside Office and Teams, governed by existing identity, permissions, and EU Data Boundary controls.
avoid_if: You are not on Microsoft 365, or you want the most capable standalone assistant independent of a single ecosystem.
permalink: false
source_ids:
  - source_microsoft_copilot_overview_2026_06
seo:
  primary_query: Microsoft Copilot review
  secondary_queries:
    - Microsoft 365 Copilot for business
    - Microsoft Copilot GDPR EU data
    - ChatGPT Team vs Microsoft Copilot
  search_intent: comparison
  target_question: Is Microsoft Copilot a good AI productivity tool for European SMBs?
  direct_answer: >-
    Microsoft Copilot is the strong choice for European SMBs already on
    Microsoft 365 that want AI inside Word, Excel, Outlook, and Teams under
    existing identity, permissions, and EU Data Boundary controls. It is a
    weak fit if you are not on Microsoft 365. The real catch: the add-on is
    about $18-30 per user monthly on top of your base licence, and some LLM
    routing can leave the EU.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Microsoft Copilot suits Microsoft 365 organisations that want AI inside
    Office and Teams under existing governance and the EU Data Boundary. It is
    an add-on priced per user on top of a base licence, ecosystem-bound, and
    some LLM routing (worldwide capacity, Anthropic models) can leave the EU
    unless configured otherwise.
  follow_up_questions:
    - What is Microsoft Copilot best for?
    - How much does Microsoft 365 Copilot cost per user?
    - Does Microsoft Copilot keep data in the EU?
    - How does Microsoft Copilot compare with ChatGPT Team?
---

## Short Answer

Microsoft Copilot is strongest when the organisation already lives in Microsoft 365: it brings AI into Word, Excel, Outlook, and Teams within the same identity, permissions, and compliance boundary you already govern. It reads and acts on content through Microsoft Graph, so it only surfaces data each user is already allowed to see. Generally available since November 2023, it is now one of the most widely deployed AI assistants in the enterprise: Microsoft reports crossing roughly 20 million paid Microsoft 365 Copilot seats and more than 2 million licensed organisations by its FY26 Q3 close. That integration is its main advantage and its main constraint. Value drops sharply outside Microsoft 365, capability depends on how your data and licences are configured, and the assistant itself does not move with you if you leave. The real catch is that it is an add-on, not a product you buy alone, and the all-in seat cost is two to three times the headline add-on price once you include the qualifying base licence.

## Best For

Microsoft 365 organisations that want AI assistance where the work already happens: drafting in Word, summarising long Outlook threads, building first-pass Excel analysis, and catching up on Teams meetings, all inside the tenant's existing identity, sensitivity labels, and audit. Because Copilot inherits Microsoft 365 permissions, it is a more controllable starting point than a standalone assistant that you wire into corporate data by hand.

Pricing signal: the free **Microsoft 365 Copilot Chat** is included with eligible Microsoft 365 plans but only grounds on public web data, not your files, mail, or Teams. The paid **Microsoft 365 Copilot Business** add-on that connects to your work data is about $18 per user per month (promotional, rising to $21 from 1 July 2026); the **Copilot Enterprise** add-on is about $30 per user per month. Those numbers sit on top of a qualifying Microsoft 365 base licence, so plan for a true all-in cost well above the add-on alone.

## Avoid If

You are not on Microsoft 365, or you want the single most capable general-purpose assistant decoupled from one vendor's suite. Outside Office, Teams, and the Microsoft Graph, Copilot's grounding advantage largely disappears, and you would be paying ecosystem-bound add-on pricing for a narrower benefit.

Setup burden is mostly governance, not installation. The hard part is data hygiene: because Copilot surfaces anything a user already has access to, oversharing in SharePoint and OneDrive becomes an AI discovery problem you must clean up first. Lock-in is structural rather than file-level. Your documents and mail stay in standard Microsoft 365 stores and export through normal Microsoft 365 tooling, but the Copilot capability, configuration, and any custom agents do not come with you if you leave the suite.

## Agent Fit

Delegatable actions: an agent can draft a document or email from approved source material and produce a first-pass summary of a meeting or long thread, and it can run Graph-grounded retrieval to assemble a briefing from content the user already has access to. Keep outputs as drafts in the user's own workspace, and scope custom agents (built in Copilot Studio) to specific, named data sources rather than the whole tenant.

Human approval trigger: require a person before anything customer-facing or consequential is sent, before an agent writes into shared SharePoint sites or changes permissions, and before a new Copilot agent is published or connected to a Graph connector. Admins control which agents are allowed tenant-wide, and that gate should stay tight.

Audit and recovery: Copilot interactions (prompts, responses, and citations) are logged and discoverable through Microsoft Purview audit and Content Search, with retention policies you can set; admin actions on agents are also recorded in Purview audit logs. Recovery leans on the underlying Microsoft 365 stores - SharePoint and OneDrive version history and recycle bin, mailbox recovery - rather than a Copilot-specific undo. Tighten the offending user's or agent's permissions and Graph access before re-enabling.

Agent readiness verdict: adequate to strong for organisations that invest in Microsoft 365 governance, because identity, permissions, sensitivity labels, and Purview audit are genuinely solid; weaker for teams that have not done the data-access cleanup, since Copilot will faithfully surface whatever was already overshared.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Microsoft Corporation is headquartered in Redmond, Washington; EU customers typically contract with Microsoft Ireland Operations Limited (Dublin). As a US-parented provider it remains exposed to US legal process, mitigated contractually.
- **EU data region:** for EU customers Microsoft 365 Copilot is an EU Data Boundary service and a covered data-residency workload (Advanced Data Residency / Multi-Geo) since 1 March 2024. Important caveat: worldwide-capacity routing and Anthropic models are out of scope for the EU Data Boundary, and new tenants since March 2026 may have Flex Routing enabled by default, which can send data outside the EU unless disabled.
- **DPA:** public. The Microsoft Products and Services Data Protection Addendum covers Microsoft 365 Copilot and is published online; no separate request is needed.
- **Subprocessor list:** public. Microsoft publishes its Online Services subprocessor list via the Trust Center and commits to advance notice of new subprocessors; Anthropic is listed as a Copilot subprocessor.
- **Most important diligence action:** if strict EU residency matters, review and where needed disable Flex Routing and assess the Anthropic-model path before rollout, and run a SharePoint/OneDrive access review so Copilot does not surface overshared content.

This is not legal advice and does not certify GDPR compliance. Microsoft provides the contractual and tooling building blocks, but residency and lawful use depend on how your tenant is configured.

## Alternatives

- [ChatGPT Team](/tools/chatgpt-team/) — a stronger standalone general-purpose assistant if you are not committed to Microsoft 365 and value model capability over native Office grounding.
- Google Gemini in [Google Workspace](/tools/google-workspace/) — the equivalent embedded assistant if your organisation runs Workspace instead of Microsoft 365.
- Self-hostable or EU-hosted assistants if data residency is non-negotiable and you want to avoid US-parent jurisdiction and out-of-boundary LLM routing entirely.
- See the [scoring methodology](/methodology/) behind these judgments.
