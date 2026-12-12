---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_tresorit
layout: layouts/article.njk
eyebrow: Tool Profile
title: Tresorit
summary: A Swiss-headquartered, end-to-end encrypted business file storage and sharing SaaS owned by Swiss Post, assessed for European SMBs through jurisdiction, data residency, DPA, export, recovery, and agent-governance trade-offs.
best_for: Regulated or privacy-sensitive teams that want managed, end-to-end encrypted, zero-knowledge file storage with EU or Swiss data residency and a self-service DPA, and do not want to run a server.
avoid_if: You need broad real-time document collaboration, deep third-party automation, or an open-source, self-hostable stack you fully control.
permalink: false
source_ids:
  - source_tresorit_overview_2026_07
seo:
  primary_query: Tresorit review
  secondary_queries:
    - Tresorit end-to-end encrypted storage
    - Tresorit Swiss cloud storage business
    - Tresorit GDPR data residency
  search_intent: comparison
  target_question: Is Tresorit a good file storage tool for European SMBs?
  direct_answer: >-
    Tresorit is worth shortlisting for European SMBs that want managed, end-to-end encrypted file storage with EU or Swiss data residency and a self-service DPA, without running a server. It is a weaker fit if you need broad real-time collaboration, deep automation, or an open-source self-hosted stack. The catch: it is a proprietary, cloud-only SaaS running on Microsoft Azure, so a US-parented infrastructure provider sits underneath the Swiss vendor.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Tresorit is a Swiss-headquartered, end-to-end encrypted business file storage SaaS, majority-owned by Swiss Post since 2021 and running on Microsoft Azure. It offers zero-knowledge encryption, EU and Swiss data-residency choices, and a self-service DPA, but it is proprietary and cloud-only, so export depends on syncing decrypted content out through the clients and the full subprocessor list is not clearly published.
  follow_up_questions:
    - What is Tresorit best for?
    - Who owns Tresorit and where is it based?
    - Where does Tresorit store data and can you choose the region?
    - What should European SMBs verify before using Tresorit with personal data?
---

## Short Answer

Tresorit is a managed, end-to-end encrypted file storage and sharing service, in the same problem space as Proton Drive and Filen but aimed squarely at businesses with elevated compliance needs. Files are encrypted on your device before upload under a zero-knowledge model, so the vendor should not be able to read content. It was founded in 2011 with Hungarian roots, is headquartered in Zurich, and has been majority-owned by Swiss Post since 2021, which is the core of its Swiss and EU jurisdiction and data-residency pitch.

The real catch is that it is a proprietary, cloud-only SaaS running on Microsoft Azure. There is no self-hosting, so you trade control for a service you do not have to run, and a US-headquartered infrastructure provider sits underneath the Swiss vendor. Because content is client-side encrypted, export means syncing decrypted files out through the apps rather than copying a server archive, so plan and test migration before you depend on it.

## Best For

Regulated or privacy-sensitive teams (legal, finance, healthcare, professional services, public sector) that want end-to-end encrypted, zero-knowledge storage as a managed service, with someone able to configure policies and residency but nobody who wants to run a server. Tresorit is strongest when the job is confidential file storage and controlled sharing with EU or Swiss data residency, and when a self-service DPA and Admin Center controls matter more than a broad collaboration suite.

Pricing signal: Tresorit sells per-user subscriptions billed monthly or annually (with an annual discount). The published business tiers are Professional (1 user, 4 TB), Business (from 3 users, from 6 TB), Business Pro (from 5 users, from 15 TB), and a custom Enterprise plan. Exact per-user prices were not shown on the first-party pricing page at access time, so confirm the current quote and currency directly; positioning is premium relative to mainstream file sync.

## Avoid If

Teams whose actual need is real-time co-editing of documents, wikis, and a broad collaboration suite. Tresorit stores and shares files securely but is not a Google-Workspace-style editing environment; if that is the centre of gravity, a broader suite or self-hosted Nextcloud fits better.

Also avoid it if you want an open-source, self-hostable stack you fully control, or deep third-party automation. Tresorit is proprietary and cloud-only, so the deeper lock-in risk is the combination of no self-hosting and export that depends on client-side sync rather than a plain-file archive. Treat backup and migration as a tested procedure, not an assumption.

## Agent Fit

Delegatable actions: within tightly scoped limits, an agent can help administer the workspace through the Admin Center and any available API, for example reconciling user and folder access against a policy and flagging stale or externally shared links for a human to review, or organising and moving files into agreed shared folders (tresors) where inputs and destinations are pinned. Keep early automation read-and-report or staged, not direct production deletes, especially given that zero-knowledge encryption means an agent without client-side keys cannot inspect content.

Human approval trigger: require a person to sign off before deleting folders or files, before creating or changing external (public) share links, and before changing residency or subscription settings. Those actions are where an agent can cause data loss or an exposure incident, so they belong behind an explicit gate.

Audit and recovery: the Admin Center exposes role-based control, folder-level permissions, policy settings, SSO, and access logs, and file versioning plus a recycle bin give a rollback path. Audit-log depth and any API-side controls are only partially documented, so after a bad run, restore affected files from version history or the recycle bin, review the available access logs, and narrow any API credential scope before re-enabling automation.

Agent readiness verdict: limited today, because zero-knowledge encryption and an automation surface that is not fully confirmed on first-party docs constrain safe delegation; use it for human-in-the-loop administration, not autonomous file operations.

## GDPR And Data Handling

- **Vendor jurisdiction:** Tresorit is headquartered in Zurich, Switzerland (Tresorit AG), with Hungarian roots and offices in Zurich, Munich, and Budapest. Swiss Post AG acquired a majority stake in 2021 and is the controlling parent; some sources describe Swiss Post as now the sole shareholder. As a managed SaaS, Tresorit is the processor and you are the controller.
- **EU data region:** available and selectable. Tresorit runs on Microsoft Azure and offers data-residency choices across roughly a dozen regions including Ireland (the default), Germany, France, the Netherlands, and Switzerland; Business and Enterprise admins can assign users to a region via the Admin Center. Confirm the exact region and terms for your plan in writing.
- **DPA:** public and self-service. Eligible plan owners can sign a GDPR data processing agreement from the Admin Center (via DocuSign) and download the signed copy; confirm your plan is eligible before relying on it.
- **Subprocessor list:** partial. Microsoft (Azure) is the main infrastructure subprocessor, with affiliates in Hungary and Germany and services such as Zuora (billing) and Google reCAPTCHA named in support docs, but a single canonical public subprocessor list was not confirmed; ask for the current full list.
- **Most important diligence action:** confirm in writing the exact Azure data-residency region for your users, the eligibility and terms of the DPA, and the full current subprocessor list, and remember Microsoft Azure (US-parented) sits underneath the Swiss vendor.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. End-to-end encryption and EU or Swiss residency are meaningful controls, but they do not by themselves make a deployment compliant; verify the specifics for your data.

## Alternatives

- [Nextcloud](/tools/nextcloud/) — an open-source, self-hostable suite with file sync plus collaboration if you want to control hosting and residency yourself rather than buy a managed SaaS.
- [Seafile](/tools/seafile/) — a fast, self-hosted file sync and sharing server for teams that prefer to own the infrastructure and can run backups and restore tests.
- [ownCloud](/tools/owncloud/) — another self-hosted file sync and sharing option worth comparing on control, encryption model, and operational burden.
- See the [scoring methodology](/methodology/) behind these judgments.
