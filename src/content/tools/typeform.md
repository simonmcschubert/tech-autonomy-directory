---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_typeform
layout: layouts/article.njk
eyebrow: Tool Profile
title: Typeform
summary: A cloud, conversational one-question-at-a-time form and survey builder from a Barcelona vendor, assessed for European SMBs through data residency, export, pricing, and agent-governance trade-offs.
best_for: Teams that want polished, conversational forms and surveys with strong branding and easy sharing, and can accept US-hosted data with SCC-based transfers.
avoid_if: You need EU-only data residency for personal data, or high response volumes make the response-based pricing expensive.
permalink: false
source_ids:
  - source_typeform_overview_2026_07
seo:
  primary_query: Typeform review
  secondary_queries:
    - Typeform for European SMB
    - Typeform GDPR data residency
    - Typeform pricing responses
  search_intent: comparison
  target_question: Is Typeform a good form and survey tool for European SMBs?
  direct_answer: >-
    Typeform is worth shortlisting for European SMBs that want polished, conversational one-question-at-a-time forms and surveys with strong branding and easy sharing. The vendor is EU-based (Typeform, S.L., Barcelona), and it publishes a DPA and subprocessor list. The catch: the service is hosted in the US on AWS with no EU-only residency option found, and pricing is response-based, so it is a weaker fit if you need EU data residency or run high-volume surveys.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Typeform is a proprietary, cloud-only conversational form and survey builder from Typeform, S.L. (Barcelona, Spain). It offers a strong REST API, webhooks, OAuth, and CSV/JSON export, and publishes a DPA and subprocessor list, but it is hosted on AWS in the US with no EU-only residency option found, and pricing scales with monthly response volume.
  follow_up_questions:
    - What is Typeform best for?
    - Where does Typeform store data, and is there an EU region?
    - How much does Typeform cost?
    - How do you get your data out of Typeform?
---

## Short Answer

Typeform is a conversational form and survey builder: instead of a long page of fields, it asks one question at a time, which tends to feel more human and lift completion rates on well-designed forms. It is a polished, proprietary cloud SaaS, and the vendor entity is European: Typeform, S.L., headquartered in Barcelona, Spain, and incorporated in 2012. For a European SMB that cares about brand, that EU headquarters plus a published DPA is a genuine plus.

The catch is where the data actually lives. Typeform runs on Amazon Web Services with main servers in Virginia, USA, and the named subprocessors include US firms (AWS, Cloudflare, Google, OpenAI). No EU-only residency option was found, so international transfers rely on Standard Contractual Clauses. An EU headquarters is not the same as EU data residency, and for personal data that distinction is the thing to check first.

## Best For

Teams whose priority is a beautiful, high-completion form or survey experience: lead capture, customer feedback, quizzes, onboarding flows, and research surveys where the conversational, one-question-at-a-time design earns its keep. Typeform is strongest when branding and completion rate matter more than raw data-collection volume, and when US-hosted data under SCCs is acceptable for the kind of information you collect.

Pricing signal: Typeform uses response-based tiered pricing. There is a Free plan (100 responses/month, 1 user), then paid plans start at roughly $25/month for Basic (billed yearly, 100 responses/month), rising through Plus (1,000 responses/month) and Business (10,000 responses/month). The tier is driven by how many responses you collect, so the model is affordable for low-volume forms and can get expensive for high-volume surveys. Confirm current prices on the pricing page before you commit.

## Avoid If

You need EU-only data residency for the personal data you collect. Typeform's hosting is US-based on AWS and no EU region option was found, so if residency is a hard requirement, a self-hostable or EU-hosted survey tool fits better.

Also avoid if you run high-volume surveys on a tight budget: because the plan tier scales with monthly responses, a successful large survey can push you into a much more expensive tier. And note the lock-in shape: responses export cleanly to CSV, XLSX, and JSON, but the form definitions and conversational logic are Typeform-specific and do not port to other builders, so treat the collected data as portable and the forms themselves as something you would rebuild elsewhere.

## Agent Fit

Delegatable actions: an agent can create and update forms, themes, and questions through the Create API, and it can pull submissions on demand as structured JSON through the Responses API (or receive them in real time via the Webhooks API) to route responses into a CRM, spreadsheet, or ticket system. Both are well-scoped, read-or-build actions that suit automation. Keep early automation to reading responses and staging form changes rather than direct edits to live forms.

Human approval trigger: require a person to sign off before deleting a form or its responses, and before changing a live, public form's questions or settings while it is collecting real submissions. Those actions can destroy data or corrupt an in-flight survey, so they belong behind an explicit gate.

Audit and recovery: audit-log availability was not verified, and no documented full-workspace backup/restore procedure was found, which weakens after-the-fact review and recovery. Mitigate by keeping your own regular CSV/JSON exports of responses and a copy of form definitions, so a bad automation run can be reconstructed from your exports rather than from in-product history. Narrow the OAuth token or personal access token scope after any incident before re-enabling automation.

Agent readiness verdict: adequate to good for building forms and moving response data, thanks to a clean REST API, webhooks, and OAuth, but limited on governance and recovery because audit logging and a documented restore path were not verified; do not confuse the API surface with managed approval controls.

## GDPR And Data Handling

- **Vendor jurisdiction:** the software and service are provided by Typeform, S.L. (Barcelona, Spain), the head of a group that includes Typeform US LLC, Typeform UK Limited, and Typeform DE GmbH. The controlling entity is EU-based; the customer is the data controller and Typeform is the processor under its DPA.
- **EU data region:** not available as found. Typeform is hosted on AWS with main servers in Virginia, USA, and the DPA references redundancy across multiple geographic regions. No EU-only residency option was verified, so if you need EU residency, confirm in writing before relying on it.
- **DPA:** public. Typeform publishes a Data Processing Agreement at typeform.com/dpa, which incorporates Standard Contractual Clauses for international transfers.
- **Subprocessor list:** public. Named subprocessors include Amazon Web Services, Cloudflare, Google, OpenAI, and Zendesk (with a German entity, PowerPlay GmbH, also referenced); check the current list in the Trust Center before onboarding.
- **Most important diligence action:** decide whether US hosting under SCCs is acceptable for the data you will collect. If it is, sign the DPA and record the subprocessor list; if EU residency is required, confirm with Typeform whether an EU region exists for your plan before you build on it, and consider an EU-hosted alternative if it does not.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. An EU vendor headquarters does not by itself guarantee EU data residency; the diligence here is on hosting region, transfers, and your own export discipline.

## Alternatives

- [Tally](/tools/tally/) — a simpler, forms-first builder worth comparing if you want lower-cost or more generous free-tier form collection without the conversational styling.
- [Jotform](/tools/jotform/) — a broad form builder with many templates and integrations if you need classic multi-field forms and workflow features rather than one-question-at-a-time flows.
- [LimeSurvey](/tools/limesurvey/) — a self-hostable survey platform to compare when EU data residency and full control over hosting are the priority.
- [Formbricks](/tools/formbricks/) — an open-source, self-hostable survey and experience-management option if you want to own the data and infrastructure.
- See the [scoring methodology](/methodology/) behind these judgments.
