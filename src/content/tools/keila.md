---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_keila
layout: layouts/article.njk
eyebrow: Tool Profile
title: Keila
summary: An open-source, EU-hosted newsletter and email-campaign tool from a small German company, with self-hosting, a full JSON API, and volume-based cloud pricing.
best_for: Privacy-conscious European SMBs and nonprofits that want a simple, EU-hosted or self-hostable newsletter tool with subscriber ownership and a usable API.
avoid_if: Teams that need a full marketing-automation suite with multi-step journeys, CRM, and a large integration ecosystem.
permalink: false
source_ids:
  - source_keila_overview_2026_06
seo:
  primary_query: Keila review
  secondary_queries:
    - Keila open source Mailchimp alternative
    - Keila self hosted newsletter
    - Keila for small business
  search_intent: comparison
  target_question: Is Keila a good email marketing tool for European SMBs?
  direct_answer: >-
    Keila is a strong shortlist candidate for European SMBs and nonprofits that want a simple, EU-hosted or self-hostable newsletter tool with subscriber ownership and a full JSON API. It fits straightforward broadcast and segmentation, not multi-step automation journeys or CRM. The real trade-off is scope: it is deliberately a newsletter tool, run by a small German company, so don't expect a deep integration ecosystem.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Keila is an open-source (AGPL-3.0) newsletter tool from Keila GmbH in Germany, with Keila Cloud running entirely on EU infrastructure and a self-hosting Docker option. It fits privacy-conscious European SMBs that want broadcast newsletters, CSV/API portability, and EU data residency, but it is not a full marketing-automation suite.
  follow_up_questions:
    - What is Keila best for?
    - Is Keila open source and self-hostable?
    - Where is Keila Cloud data stored?
    - What should European SMBs verify before using Keila with personal data?
---

## Short Answer

Keila is an open-source newsletter and email-campaign tool built in Elixir and licensed under AGPL-3.0. You can self-host it from the official Docker image or use Keila Cloud, which runs entirely on EU infrastructure (Hetzner in Germany, Scaleway in France). For a European SMB, the appeal is a focused, privacy-respecting way to send newsletters with real subscriber ownership and a clean JSON API, from a vendor that is itself a German company. The catch is scope: Keila is deliberately a newsletter tool, not a marketing-automation platform. It is also a small, bootstrapped project (roughly 2,100 GitHub stars), so you trade ecosystem breadth for control and EU data residency.

## Best For

Privacy-conscious European SMBs, associations, and nonprofits that want to send broadcast newsletters and segmented campaigns without handing subscriber lists to a large US-anchored platform. Keila handles contacts, sign-up forms, segments, Liquid/MJML templates, and sending through Keila's own infrastructure or your provider (AWS SES, Sendgrid, Mailgun, Postmark, or SMTP). The data-ownership story is genuine: contacts export to CSV, the API exposes everything, and self-hosting puts the whole Postgres database under your control.

Pricing signal: Keila Cloud is volume-based with unlimited contacts on every tier, from €8/month for 2,000 emails up to €256/month for 250,000 emails (XS €8, S €16, M €32, L €64, XL €128, XXL €256). Every plan includes all features, including the API, segmentation, and custom fields. There is deliberately no free tier; the open-source build is free to self-host, with paid support on request.

## Avoid If

Teams that need a full marketing-automation suite: multi-step drip journeys, behavioral triggers, built-in CRM, landing-page builders, or a Zapier/Make-style integration marketplace. Keila is a clean newsletter tool, not a growth-automation platform, and that focus is intentional. If your team lives inside an automation canvas, Keila will feel thin.

Setup burden depends on the path. Keila Cloud is a quick start with EU hosting handled for you. Self-hosting requires real ownership: a server, Postgres, upgrades across an actively moving release cycle (~55 releases to date), backups, monitoring, and email deliverability work (SPF, DKIM, DMARC) that is yours regardless of how good the software is. Lock-in is low on paper thanks to CSV and API export, but deliverability reputation and sending configuration do not migrate.

## Agent Fit

Delegatable actions: an agent can use the JSON API to create and update contacts and segments from approved sources, and to draft campaigns from an approved brief into a saved, unsent state. Bulk contact replace/update via the API makes list hygiene a reasonable thing to delegate, provided the source of truth is trusted.

Human approval trigger: require a person to approve before a campaign is scheduled or sent, and before any bulk contact import or deletion. Sending email to a subscriber list is irreversible and reputation-affecting, so the send action is the natural hard gate; keep agents on the build-and-stage side of it.

Audit and recovery: after a questionable agent run, review recent contact changes and consent/unsubscribe fields, check which campaigns are scheduled versus sent, and pull a fresh CSV export. Self-hosting adds Postgres-level backups for true rollback; on Keila Cloud, confirm backup and restore guarantees, because they are not publicly documented. There are no native webhooks, so build your own change log if you delegate writes.

Agent readiness verdict: adequate. The full JSON API and CSV export give an agent real, structured surfaces to act on and a clean approval boundary at "send," but the absence of webhooks, granular role permissions, and documented audit logs keeps it short of strong for unattended production delegation.

## GDPR And Data Handling

- **Vendor jurisdiction:** Keila Cloud is operated by Keila GmbH, a German limited company in Seybothenreuth (Amtsgericht Bayreuth HRB 8676, managing director Philipp Schmieder). This is an EU vendor under EU law.
- **EU data region:** Keila Cloud runs entirely on EU infrastructure: Hetzner Online (Germany) and Scaleway (France), with AWS EMEA for parts of the service. Self-hosting lets you choose any EU environment.
- **DPA:** a Data Processing Agreement is referenced in the privacy policy, with Keila acting as an Art. 28 GDPR processor for contact data. Confirm you have the executed DPA before sending to subscriber lists.
- **Subprocessor list:** published in the privacy policy: Hetzner Online (DE), Scaleway (FR), Amazon Web Services EMEA, and Intuition Machines (hCaptcha, US, covered by EU Standard Contractual Clauses).
- **Most important diligence action:** if you use Keila Cloud, confirm the executed DPA and the current subprocessor list, and verify managed-cloud backup/restore guarantees; if data residency must be fully under your control, self-host on your own EU infrastructure.

This is not legal advice and does not certify GDPR compliance. EU hosting and a German operator are a strong starting point, but you remain the controller and are responsible for consent, suppression handling, and your own diligence.

## Alternatives

- [Listmonk](/tools/listmonk/) — a self-hosted, high-volume open-source newsletter tool if you want maximum sending throughput and full infrastructure control, at the cost of a more technical, less polished experience.
- [Brevo](/tools/brevo-crm/) — a managed, EU-headquartered platform if you need marketing automation, CRM, and a broad integration ecosystem more than self-hosting and a pure newsletter focus.
- A managed SaaS suite such as Mailchimp if breadth of automation and integrations matters more than EU data residency and data ownership.
- See the [scoring methodology](/methodology/) behind these judgments.
