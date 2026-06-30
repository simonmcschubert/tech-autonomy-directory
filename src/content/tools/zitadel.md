---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_zitadel
layout: layouts/article.njk
eyebrow: Tool Profile
title: Zitadel
summary: A Swiss-built, open-source identity and access platform (OIDC, SAML, SSO, MFA, passkeys) with a managed cloud that offers an EU or Switzerland data region, an API-first design, and an append-only audit trail.
best_for: European SMBs that want a developer-controllable, self-hostable IAM with strong audit and a non-US vendor, and have the engineering capacity to run it or use its EU-region cloud.
avoid_if: Teams that want point-and-click SSO administration without engineering involvement, or that only need login for a single app.
permalink: false
source_ids:
  - source_zitadel_overview_2026_06
seo:
  primary_query: Zitadel review
  secondary_queries:
    - Zitadel open source identity review
    - Zitadel vs Keycloak for small business
    - Zitadel self hosted IAM
  search_intent: comparison
  target_question: Is Zitadel a good identity and access tool for European SMBs?
  direct_answer: >-
    Zitadel is worth shortlisting for European SMBs that want a Swiss-built, open-source identity platform with developer control and a strong audit trail. It fits teams with engineering capacity to self-host or run its EU-region cloud; the free tier covers 100 daily active users and the Pro plan is $100/month. The real catch is that it is engineering-led, not a click-to-configure admin console.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Zitadel is a Swiss-built, open-source identity and access platform with OIDC/SAML, an API-first design, an append-only audit trail, and a managed cloud offering EU or Switzerland data regions; it fits engineering-capable European SMBs but is not a no-code admin tool.
  follow_up_questions:
    - What is Zitadel best for?
    - Is Zitadel open source and self-hostable?
    - Where is Zitadel cloud data stored?
    - How does Zitadel compare to Keycloak for a small business?
---

## Short Answer

Zitadel is an open-source identity and access management platform: single sign-on, OIDC and SAML, multi-factor and passkeys, multi-tenancy, and service accounts for machines and agents. It is built by CAOS AG, a Swiss company in St. Gallen founded in 2019, and runs either self-hosted or on ZITADEL Cloud, where you choose a Switzerland, EU, or Global data region at setup. For a European SMB, the appeal is concrete: a non-US vendor, a real EU data-residency option, and an architecture (event sourcing on CockroachDB/Postgres) that keeps a complete, append-only audit history. The catch is that Zitadel is developer-first. It rewards teams that work through APIs, Terraform, and config-as-code, and frustrates anyone expecting a polished click-through admin suite like a hosted Okta or Entra console.

## Best For

European SMBs and software teams that need to own their identity layer: SSO for internal tools, customer or B2B login for a product, and per-tenant isolation, with a vendor outside US jurisdiction and an EU or Swiss data region. It is strongest when you already build or operate software and can treat identity as infrastructure: define projects, roles, and applications through the API or Terraform, and stream audit events into your own monitoring.

Pricing signal: self-hosting is free under an open-source licence. ZITADEL Cloud has a genuinely usable free tier (100 daily active users, all security features, unlimited users and organizations, 3 identity providers) and a Pro plan at $100/month covering 25,000 daily active users with a custom domain, 99.5% uptime SLA, and a 1-hour response SLA. Enterprise is custom-priced for unlimited DAU, higher SLAs, and a commercial licence. The pricing meters daily active users, not seats, so cost scales with login activity rather than headcount.

## Avoid If

Teams that want to administer SSO entirely through a finished graphical console, with no appetite for APIs, CLI, or infrastructure-as-code. Also avoid it when you only need login for a single off-the-shelf app that already integrates with Google Workspace or Microsoft 365; Zitadel is more platform than that workflow needs.

Setup burden is medium to high. Self-hosting means owning a CockroachDB or Postgres backend, upgrades, backups, restore testing, and security patching. Lock-in is moderate: the API gives full programmatic access and the event store retains complete history, but there is no one-click full-tenant or CSV export, so a migration off Zitadel runs through the API or a database backup, which you should rehearse before committing production identities.

## Agent Fit

Delegatable actions: through the gRPC, connectRPC, or HTTP/JSON API (or the Terraform provider), an agent can provision and deprovision users, assign or revoke project and application roles, and create scoped service accounts for other automations, when inputs and target projects are tightly constrained. A second safe pattern is generating access-review reports and flagging dormant or over-privileged accounts from the event stream. Keep early automation scoped to a non-production organization or a single project.

Human approval trigger: require a person to approve before an agent grants admin or org-owner roles, rotates production client secrets or signing keys, or changes an instance-level policy (login, MFA, or branding). Those changes affect everyone who logs in, so they should never be a silent agent write.

Audit and recovery: Zitadel's defining strength here is its append-only event store, which records every action by every user over unlimited history and can be streamed to a SIEM via webhooks or the Events API. After a questionable run, you can reconstruct exactly what an agent did, revoke the affected roles or service-account keys, and reset state. Recovery still depends on your own database backups, since the event log explains the change but does not restore deleted infrastructure for you.

Agent readiness verdict: adequate to strong for engineering-capable teams. The API coverage, OAuth/OIDC, granular roles, and exhaustive audit trail are real strengths; the gaps are operational (your backups, your restore discipline) and the fact that the polished natural-language and MCP paths today are community projects, not first-party guarantees.

## GDPR And Data Handling

- **Vendor jurisdiction:** CAOS AG, headquartered at Lerchenfeldstrasse 3, 9014 St. Gallen, Switzerland. Switzerland is not in the EU but holds an EU adequacy decision, so transfers are generally permissible; the vendor is governed by the Swiss nFADP, not a US parent.
- **EU data region:** yes for ZITADEL Cloud. You select Switzerland, EU, or Global when creating an instance; choosing EU or Switzerland keeps data in that region. Self-hosting puts the region entirely in your hands.
- **DPA:** publicly available through the ZITADEL Trust Center (https://trust.zitadel.com) alongside Standard Contractual Clauses, with no NDA required to review core materials.
- **Subprocessor list:** published in the same Trust Center, together with ISO 27001 and SOC 2 Type II reports. Pull the current list and confirm it matches your chosen region.
- **Most important diligence action:** decide region before you create the instance (it is set at setup), and if you self-host, confirm who owns the database, backups, and restore testing in writing before storing production identities.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Vendor certifications and adequacy decisions reduce risk but do not replace your own review of the DPA, subprocessors, and chosen data region.

## Alternatives

- [Keycloak](/tools/keycloak/) — the larger, more battle-tested open-source IAM if you want the widest community and integration coverage and can accept a heavier, more dated admin experience.
- [Authentik](/tools/authentik/) — a self-hostable identity provider that is often quicker to stand up for internal SSO, if you do not need Zitadel's multi-tenancy or event-sourced audit depth.
- [Authelia](/tools/authelia/) — a lightweight authentication and 2FA layer for protecting internal apps behind a reverse proxy, if a full IAM platform is more than the workflow needs.
- See the [scoring methodology](/methodology/) behind these judgments.
