---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_tally
layout: layouts/article.njk
eyebrow: Tool Profile
title: Tally
summary: A free-first, EU-based no-code form builder, assessed for European SMBs through jurisdiction, EU data hosting, DPA, export, and agent-governance trade-offs.
best_for: Teams that want a genuinely free, EU-based form builder with a public DPA, EU data hosting, and clean data export, without running any infrastructure.
avoid_if: You need a self-hostable forms tool, a heavyweight survey suite, or OAuth-based access controls and formal support guarantees.
permalink: false
source_ids:
  - source_tally_overview_2026_07
seo:
  primary_query: Tally review
  secondary_queries:
    - Tally form builder review
    - Tally GDPR EU form builder
    - Tally Typeform alternative
  search_intent: comparison
  target_question: Is Tally a good form builder for European SMBs?
  direct_answer: >-
    Tally is worth shortlisting for European SMBs that want a genuinely free, EU-based form builder with a public DPA and EU data hosting. The vendor is Tally BV in Ghent, Belgium, the free plan covers unlimited forms and submissions within fair-usage limits, and responses export via CSV, Google Sheets, API, and webhooks. It is a weaker fit if you need self-hosting, OAuth access controls, or a heavyweight survey suite.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Tally is a proprietary, EU-based (Tally BV, Ghent, Belgium) no-code form builder with a genuinely free tier covering unlimited forms and submissions, a public DPA, and a claim that data is hosted in the EU. Responses export via CSV, Google Sheets, a free token-authenticated API, and webhooks; there is no self-hosting, and the DPA names only subprocessor categories, so confirm the hosting region and transfer basis for your data.
  follow_up_questions:
    - What is Tally best for?
    - Is Tally really free and where is data hosted?
    - How do you get your data out of Tally?
    - What should European SMBs verify before using Tally with personal data?
---

## Short Answer

Tally is a no-code form and survey builder in the same space as Typeform, Jotform, and Google Forms, but with two distinguishing angles for European SMBs: it is built and hosted by an EU company (Tally BV in Ghent, Belgium), and its free tier is unusually generous, covering unlimited forms and submissions within fair-usage limits along with advanced features like conditional logic, calculations, file uploads, and payment collection. The editor is clean and Notion-like, which is a large part of its appeal.

For a European SMB, the draw is a form builder you can adopt in minutes, that keeps data in the EU, publishes a data processing agreement, and lets you pull responses out cleanly via CSV, Google Sheets, or an API. It is a proprietary hosted service, not open source and not self-hostable, so the durable asset is your exported response data rather than the forms themselves.

## Best For

Teams that want a genuinely free, EU-based form builder without running any infrastructure: marketing, HR, ops, and support teams collecting signups, feedback, applications, and payments. Tally is strongest when EU jurisdiction and a public DPA matter, when the free tier removes budget friction, and when you value a fast, modern editor over a heavyweight survey platform.

Pricing signal: the model is free-first. The free plan includes unlimited forms and submissions within fair-usage limits and most advanced fields. Tally Pro is €20 per month (branding removal, custom domains, unlimited team collaboration, extended analytics, 30-day version history), and Business is €65 per month (data-retention controls, email verification, 90-day version history). Two months are free on yearly billing. For most small teams the real cost is zero to low.

## Avoid If

You need a self-hostable forms tool: Tally is cloud-only with no on-premise option, so if your policy requires forms to run inside your own infrastructure, look at self-hostable alternatives instead. Also avoid it if you need a heavyweight survey suite with advanced statistical analysis and panel management, or if your access model requires OAuth and granular per-user audit logging rather than a shared bearer API key.

The lock-in consideration is mild but real: your response data exports cleanly, but form definitions live only in Tally's hosted builder with no export format, so the forms themselves cannot be migrated as-is to another tool. Treat the exported responses (CSV, Google Sheets, API) as your record of truth.

## Agent Fit

Delegatable actions: an agent can read and route new submissions in real time through webhooks (the FORM_RESPONSE event) or by polling the token-authenticated REST API, and it can sync responses into Google Sheets or downstream systems via Zapier or Make and reconcile or clean up webhook endpoints. Submission payloads are structured JSON, which makes downstream parsing reliable. Keep early automation read-and-route rather than direct destructive changes.

Human approval trigger: require a person to sign off before deleting forms or submissions and before publishing or changing a live form (including its fields, notifications, or payment settings). Those actions can silently drop collected data or change what respondents see, so they belong behind an explicit gate.

Audit and recovery: no public account-wide audit log was found, which weakens after-the-fact review; Pro and Business add 30- and 90-day form version history, and response data is recoverable via CSV, Google Sheets, and API exports. After a bad run, restore an earlier form version if needed, re-export the current responses, and narrow the API token's scope before re-enabling automation. Because authentication is a shared bearer API key rather than OAuth, treat that token as a high-value secret.

Agent readiness verdict: good for submission routing and response sync given the free API, webhooks, and clean JSON, but limited for governed production changes until you add human approval gates and compensate for the missing OAuth and audit-log controls.

## GDPR And Data Handling

- **Vendor jurisdiction:** the service is developed and operated by Tally BV, a limited liability company under Belgian law based in Ghent, Belgium (enterprise number 0776.979.007). This is an EU vendor, which is a stronger jurisdiction baseline than most US-based forms tools. Tally acts as processor; you are the controller.
- **EU data region:** Tally's site states "Made and hosted in the EU" and its privacy policy says personal data is stored on servers within the European Union. However, the published DPA does not name a specific region and permits limited transfers outside the EEA, so confirm the concrete hosting region and any transfer basis in writing for your data.
- **DPA:** a data processing agreement is publicly available at tally.so/help/data-processing-agreement.
- **Subprocessor list:** not published as named companies. The DPA identifies only subprocessor categories (hosting, payments, communications) and states the identity of each subprocessor need not be disclosed; ask for the current named list before processing sensitive personal data.
- **Most important diligence action:** get the specific EU hosting region and the named subprocessor list confirmed in writing, and decide whether the DPA's conditional non-EEA transfer clause is acceptable for the personal data your forms collect.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. An EU vendor and a public DPA reduce diligence effort but do not replace your own controller obligations, data-mapping, and retention decisions.

## Alternatives

- [Formbricks](/tools/formbricks/) — an open-source, self-hostable survey and forms platform if you need to run the tool inside your own EU infrastructure rather than a hosted-only SaaS.
- [Typeform](/tools/typeform/) — a polished conversational form builder to compare on design and integrations, though as a US-based vendor with a paid-first model the jurisdiction and cost trade-offs differ.
- [Jotform](/tools/jotform/) — a broad, feature-heavy form builder worth comparing if you need extensive templates and form widgets beyond Tally's lean editor.
- See the [scoring methodology](/methodology/) behind these judgments.
