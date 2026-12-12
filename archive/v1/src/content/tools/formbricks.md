---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_formbricks
layout: layouts/article.njk
eyebrow: Tool Profile
title: Formbricks
summary: An open-source, AGPL-licensed survey and feedback platform from a German GmbH, with EU-hosted managed cloud and full self-hosting for teams that want survey data they control.
best_for: European SMBs that want a self-hostable or EU-hosted survey and feedback tool with a public DPA, full export, and webhook/API routing into their own stack.
avoid_if: Teams that only need a single embeddable contact form, or that want a mature analytics suite and long support track record today.
permalink: false
source_ids:
  - source_formbricks_overview_2026_06
seo:
  primary_query: Formbricks review
  secondary_queries:
    - Formbricks open source survey
    - Formbricks self hosted
    - Formbricks for small business
  search_intent: comparison
  target_question: Is Formbricks a good forms and survey tool for European SMBs?
  direct_answer: >-
    Formbricks is worth shortlisting for European SMBs that want an open-source survey and feedback tool they can self-host or run on EU-hosted cloud, with a public DPA and full CSV, JSON, and API export. It fits feedback, in-app, and link surveys better than one-off contact forms. The real trade-off is product youth and a managed cloud that jumps from a 250-response free tier to 74 dollars a month.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Formbricks is an open-source, AGPL-licensed survey platform from a German GmbH, with EU-hosted cloud (AWS Frankfurt), a public DPA and subprocessor list, and full export plus webhooks for routing data. It is young but actively maintained, and the cloud free tier is capped at 250 responses a month.
  follow_up_questions:
    - What is Formbricks best for?
    - Is Formbricks open source and self-hostable?
    - Where is Formbricks Cloud data stored?
    - What should European SMBs verify before using Formbricks with personal data?
---

## Short Answer

Formbricks is an open-source survey and experience-management platform built by Formbricks GmbH in Kiel, Germany. Released under AGPL-3.0, it covers link surveys, in-app and website surveys, and email feedback, positioning itself as a Qualtrics and Typeform alternative. For a European SMB the appeal is concrete: you can self-host the Community Edition for free on your own infrastructure, or use a managed cloud that already runs on AWS in Frankfurt with a public DPA. The catch is youth and scope. With roughly 12,400 GitHub stars and 200-plus releases, it ships fast but is still a young product, and the cloud pricing jumps from a 250-response free tier straight to 74 dollars a month, so the economics only work above a certain volume or when you self-host.

## Best For

European teams that treat surveys and feedback as an ongoing operational stream, not a one-off form: product feedback, NPS and CSAT, website intercepts, and in-app micro-surveys that need to land in their own stack. The self-hostable Community Edition keeps responses inside infrastructure you choose, and the managed cloud keeps them in the EU by default. That combination of EU hosting plus a self-host escape hatch is a genuine data-control story rather than a marketing one.

Pricing signal: the Community Edition is free to self-host with unlimited responses, no per-response fees, full API access, branding removal, and SSO via OpenID Connect. The managed cloud has a free Hobby tier (one workspace, 250 responses per month, hosted in Frankfurt), then Pro at 74 dollars per month (2,000 responses, three workspaces, all integrations, custom webhooks) and Scale at 325 dollars per month (5,000 responses, team roles, two-factor auth). The self-hosted Enterprise Edition is quoted separately, around 99 euros per month billed annually at the entry level. The free licence is a control signal, not a guarantee of lower total cost once you count hosting and admin time.

## Avoid If

Teams that just need a single embeddable contact form on a marketing site: Formbricks is a feedback and survey platform, and that is more surface area than a basic form widget requires. Also avoid the managed cloud above light volume unless the numbers work; the gap between the 250-response free tier and the 2,000-response Pro plan is a real cost cliff for steady feedback collection. And avoid unmanaged self-hosting when nobody clearly owns security updates, access reviews, and restore testing.

Setup burden depends on the path. The managed cloud is a quick start. Self-hosting runs through Docker and is well documented, but it makes the Postgres database, file storage, upgrades, backups, and patching your team's responsibility. Lock-in is low on paper given CSV, JSON, and API export, but test a full export-and-reimport with real response data and file uploads before you treat migration as solved.

## Agent Fit

Delegatable actions: an agent can pull new survey responses through the API or a webhook and summarize or label them into approved queues (for example, tagging incoming feedback by theme and routing it to Slack, Notion, or a ticket via Zapier, n8n, or Make), and it can assemble periodic CSV or JSON exports for reporting. Keep destinations and credentials tightly scoped and prefer routing into review queues over direct writes elsewhere.

Human approval trigger: require a person to sign off before an agent edits consent or privacy text on a live survey, deletes response data, or changes who can access a workspace. Those actions touch personal data and legal text, so they should never run unattended.

Audit and recovery: after a questionable agent run, review recent response exports, webhook delivery logs, survey configuration changes, and workspace membership. Because responses export cleanly to CSV and JSON and self-hosting gives direct database access, a recent export plus a tested Postgres backup gives you a real rollback path. Managed-cloud restore SLAs are not publicly detailed, so confirm them if you stay on cloud.

Agent readiness verdict: adequate. The full API, webhooks, and clean structured exports make read-and-route automation realistic today, but permission granularity, audit-log depth, and managed-cloud recovery guarantees should be tested against your real deployment before you delegate anything that writes or deletes.

## GDPR And Data Handling

- **Vendor jurisdiction:** Formbricks GmbH, a German limited company based in Kiel, Germany, under German and EU law.
- **EU data region:** Formbricks Cloud runs on AWS in Frankfurt, Germany; self-hosting lets you place data in any EU environment you control. Confirm the region on your specific plan.
- **DPA:** a Data Processing Agreement is published at formbricks.com/dpa and is described as effective without separate signature, which is unusually accessible for the category.
- **Subprocessor list:** published in the privacy policy and DPA annex, naming AWS (Germany), Google Cloud (EU), Stripe (US, payments), Brevo, Sentry, PostHog EU, and Chatwoot (US, support); the US-based support and payment processors are the items to review against your data flows.
- **Most important diligence action:** if residency matters, self-host in your own EU infrastructure or confirm the Frankfurt region in writing, and review the named US subprocessors (Stripe, Chatwoot) against the personal data you actually collect.

This is not legal advice and does not certify GDPR compliance. Vendor claims of SOC 2 Type II and in-progress ISO 27001 should be verified against current reports before you rely on them.

## Alternatives

- Longer-established open-source survey tools such as LimeSurvey if you want a deeper question and analysis feature set and a longer track record, at the cost of a more dated interface.
- [Baserow](/tools/baserow/) — an EU-built open-source database with forms if your real need is structured data collection feeding a database rather than survey analytics.
- A managed proprietary survey SaaS (Typeform, Qualtrics) if polish, integrations, and a support contract matter more than self-hosting and AGPL licensing.
- See the [scoring methodology](/methodology/) behind these judgments.
