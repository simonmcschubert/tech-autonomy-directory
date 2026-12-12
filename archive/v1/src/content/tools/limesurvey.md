---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_limesurvey
layout: layouts/article.njk
eyebrow: Tool Profile
title: LimeSurvey
summary: A German-built, open-source survey and forms platform you can self-host or run on EU cloud infrastructure, assessed for European SMBs through jurisdiction, residency, export depth, recovery, and agent-governance trade-offs.
best_for: Teams that want a serious, open-source survey and forms tool they can self-host or run on EU (German) cloud infrastructure from a German vendor, with deep, research-grade export.
avoid_if: You want a polished, zero-admin drag-and-drop form builder and do not value self-hosting or advanced question logic.
permalink: false
source_ids:
  - source_limesurvey_overview_2026_07
seo:
  primary_query: LimeSurvey review
  secondary_queries:
    - LimeSurvey self hosted survey tool
    - LimeSurvey open source review
    - LimeSurvey GDPR EU hosting
  search_intent: comparison
  target_question: Is LimeSurvey a good survey and forms tool for European SMBs?
  direct_answer: >-
    LimeSurvey is worth shortlisting for European SMBs that want an open-source survey and forms tool they can self-host or run on German (Hetzner) cloud infrastructure from a German vendor, LimeSurvey GmbH. Export is a real strength (CSV, Excel, PDF, SPSS, R, STATA plus the RemoteControl 2 API), which keeps lock-in low. It is a weaker fit if you want a slick, zero-admin drag-and-drop form builder.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    LimeSurvey is a GPL-2.0-or-later, self-hostable survey and forms platform from LimeSurvey GmbH in Hamburg, Germany, with a hosted LimeSurvey Cloud that stores survey data in Germany via Hetzner. Its research-grade question types and deep export (CSV, Excel, PDF, SPSS, R, STATA, API) make it strong on portability, though it is more admin-oriented than a consumer form builder.
  follow_up_questions:
    - What is LimeSurvey best for?
    - Is LimeSurvey self-hostable and free?
    - Where does LimeSurvey Cloud host data?
    - How do you get your data out of LimeSurvey?
    - What should European SMBs verify before using LimeSurvey with personal data?
---

## Short Answer

LimeSurvey is an open-source survey and forms platform, in the same space as Typeform, Jotform, and Tally but weighted toward serious, research-grade surveys rather than quick consumer forms. Originally released in 2003 as PHPSurveyor, it is distributed under GPL-2.0-or-later, so you can self-host the Community edition free, or subscribe to LimeSurvey Cloud (LimeSurvey Professional) run by the vendor. For a European SMB, two things stand out: the vendor is a German company, LimeSurvey GmbH in Hamburg, and the cloud stores survey data in Germany on Hetzner infrastructure.

The trade-off is that LimeSurvey is powerful and configurable rather than effortless. Its strength is deep question logic and genuinely strong export (CSV, Excel, PDF, SPSS, R, STATA, plus a JSON-RPC API), which is exactly what keeps lock-in low. The cost is a steeper learning curve and, if you self-host, server ownership.

## Best For

Teams that need real surveys, questionnaires, or research forms and value control: either self-hosting on EU infrastructure you own, or a hosted plan from a German vendor with data in Germany. It suits organisations that care about a strong EU jurisdiction and residency story, want portable data they can push into SPSS or R, and have either a small ops owner for self-hosting or the budget for the managed cloud.

Pricing signal: the Community edition is free and open source (GPL-2.0-or-later) to self-host. LimeSurvey Cloud is a per-plan SaaS subscription with a free tier and paid plans starting around EUR 29-34 per month (prices shown include 19% VAT), rising through Expert and Business tiers to a custom Corporate plan with SSO and LDAP. That is a mid-market, transparent pricing model rather than an enterprise "contact us" wall.

## Avoid If

Teams whose real need is a slick, zero-admin drag-and-drop form builder for lead capture, signups, or lightweight feedback. LimeSurvey can do forms, but its centre of gravity is structured surveys with rich question types and conditional logic; if you want the fastest possible pretty form, Typeform or Tally will feel lighter.

Setup and learning burden is medium, and higher if you self-host. Self-hosting means owning a PHP/SQL application: upgrades, backups, and restore tests are yours. The lock-in risk is genuinely low thanks to strong export, but back up and restore still need a documented, tested procedure because data lives in a SQL database plus uploaded files, not plain files you can copy.

## Agent Fit

Delegatable actions: through the RemoteControl 2 API (JSON-RPC or XML-RPC), an agent can create and configure surveys, manage participant/token lists, and export response data (for example pulling completed responses to CSV or into an analysis pipeline). It can also reconcile and report on survey status and response counts. Keep early automation to read-and-report or staged changes rather than direct production edits.

Human approval trigger: require a person to sign off before activating a survey that emails participants, before sending invitations or reminders to a participant list, and before deleting surveys or response sets. Those are the actions where an agent can send unwanted external mail or cause irreversible data loss, so they belong behind an explicit gate.

Audit and recovery: LimeSurvey provides survey-level structure export (.lss) and strong response export (CSV, Excel, SPSS, R, STATA), so a bad run can be reconstructed from a prior export; self-hosting adds full database access for point-in-time restore. Audit logging is partial rather than a rich immutable trail, so pair automation with your own export snapshots before each run and scope the API session credentials tightly.

Agent readiness verdict: good for survey and response automation because the API and export paths are real and the data is well structured, but treat participant emailing and deletions as human-gated, and do not confuse the API surface with managed approval controls.

## GDPR And Data Handling

- **Vendor jurisdiction:** the software is developed and licensed by LimeSurvey GmbH, headquartered at Papenreye 63, 22453 Hamburg, Germany. This is an EU vendor. If you self-host, you are your own data controller.
- **EU data region:** self-hosting lets you keep data in EU infrastructure you control. For LimeSurvey Cloud, the vendor offers multiple hosting regions and states that when you select Germany or Finland, data is stored exclusively on a server in that country; the cloud data processing agreement states processing takes place exclusively in Germany via Hetzner. Confirm your specific region in writing on your plan.
- **DPA:** available on request rather than as a single published PDF link here. LimeSurvey provides a self-service GDPR data processing agreement in the account profile that you generate and download, already signed by the vendor; obtain and file it before using the hosted service with personal data.
- **Subprocessor list:** partial. The privacy notice names Hetzner Online GmbH (German survey-data hosting), and separately names Zoho (CRM/marketing, with India backend under EU standard contractual clauses) and Google Ireland (analytics) for the vendor's own website operations. Ask for the full, current subprocessor list scoped to the survey service on your plan.
- **Most important diligence action:** decide self-host versus cloud first. If residency matters most, self-host in EU infrastructure you control and document where the database, uploads, and backups physically sit; if you use LimeSurvey Cloud, confirm the Germany/Finland region, download the DPA, and get the survey-service subprocessor list in writing.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. A German vendor and German hosting is a strong jurisdiction and data-residency starting point, but you remain responsible for your DPA, configuration, and, if self-hosting, backups, restore tests, and patching.

## Alternatives

- [Formbricks](/tools/formbricks/) — an open-source, self-hostable survey and experience-management tool worth comparing if you want a more modern, product-embedded feel with a similar control story.
- [Typeform](/tools/typeform/) — a polished, conversational SaaS form builder to compare if design and ease beat self-hosting and research-grade logic for you.
- [Tally](/tools/tally/) — a lightweight, low-cost form builder for quick forms and signups where LimeSurvey's depth would be overkill.
- See the [scoring methodology](/methodology/) behind these judgments.
