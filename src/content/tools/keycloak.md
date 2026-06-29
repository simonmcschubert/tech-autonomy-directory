---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_keycloak
layout: layouts/article.njk
eyebrow: Tool Profile
title: Keycloak
summary: The de-facto open-source identity and access management server, offering self-hosted SSO, OIDC/OAuth2/SAML, and user federation under Apache-2.0, now a CNCF project.
best_for: Technical European SMBs that want to own their single sign-on, user directory, and identity data on their own infrastructure and have the admin capacity to run it.
avoid_if: Teams without dedicated capacity for identity operations, who would be better served by a managed SSO provider with a DPA and support contract.
permalink: false
source_ids:
  - source_keycloak_overview_2026_06
seo:
  primary_query: Keycloak review
  secondary_queries:
    - Keycloak open source SSO review
    - Keycloak for small business
    - Keycloak self hosted identity management
  search_intent: comparison
  target_question: Is Keycloak a good identity and access tool for European SMBs?
  direct_answer: >-
    Keycloak is a strong fit for technical European SMBs that want to self-host
    single sign-on and own their identity data, using standard OIDC, OAuth2, and
    SAML under an Apache-2.0 licence. It is the de-facto open-source IAM server
    and a CNCF project. The real catch is operations: there is no first-party
    managed cloud, so you own hosting, upgrades, backups, and restore testing.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Keycloak is the leading open-source identity and access management server,
    offering self-hosted SSO with OIDC, OAuth2, and SAML under Apache-2.0. It is
    a CNCF project with strong APIs and auditing, but there is no first-party
    managed cloud, so you own the hosting, database backups, and recovery.
  follow_up_questions:
    - What is Keycloak best for?
    - Is Keycloak free and self-hostable?
    - Where is Keycloak data stored, and is there a DPA?
    - What can an agent safely do through Keycloak?
---

## Short Answer

Keycloak is the leading open-source identity and access management (IAM) server: single sign-on, an identity store, and standards-based authentication through OpenID Connect, OAuth2, and SAML 2.0. It runs on your own infrastructure under the Apache-2.0 licence, became a CNCF incubating project in April 2023, and remains the upstream for the Red Hat build of Keycloak. With roughly 35,400 GitHub stars it is effectively the default when an organisation wants self-hosted SSO. For a European SMB, the appeal is owning the directory and the identity data outright instead of renting per-user authentication from a SaaS provider.

The catch is operational, not technical. There is no first-party managed Keycloak cloud. Someone on your side owns the server, its database, upgrades, certificate rotation, backups, and restore tests. Keycloak is mature and capable, but it is infrastructure you run, not a service you subscribe to.

## Best For

Technical European SMBs that want to consolidate logins across internal and customer-facing apps under one self-hosted identity provider, keep the user directory and personal data on infrastructure they control, and have the admin capacity to operate it. It is strongest when you can federate existing LDAP or Active Directory, broker external identity providers, and standardise on OIDC across your stack. If data residency or zero per-active-user cost is non-negotiable, Keycloak is usually the right answer.

Pricing signal: the software is free under Apache-2.0 with no per-seat or per-monthly-active-user fee, which is its biggest cost advantage over hosted IAM. The real spend is operations: a server (or container platform), an external database such as PostgreSQL, monitoring, backup storage, and the admin time to patch and upgrade across frequent releases (the project shipped 26.6.4 in June 2026). Budget for support if internal identity expertise is thin.

## Avoid If

Teams without dedicated capacity for identity operations. Identity is a single point of failure: if the Keycloak instance is down, misconfigured, or breached, every connected application is affected. Avoid self-hosting when nobody is clearly accountable for security updates, access reviews, and tested restores. A well-governed managed SSO provider with a DPA and an SLA is often the safer choice for a small team.

Setup burden is medium to high. The container starts quickly, but a production deployment means an external database, HA or at least a tested backup, TLS, an SMTP server for account flows, and a hardening pass. Lock-in is low on configuration — realms export to JSON — but migrating real user records, password hashes, custom themes, and SPI extensions is more involved than the config export suggests.

## Agent Fit

Delegatable actions: through the admin REST API an agent can run scheduled access reviews and flag dormant or never-logged-in accounts, and it can provision or update users, group memberships, and client (application) registrations from an approved source of truth — when its service-account credentials are scoped to a single realm with the narrowest roles needed. Keep early automation in report or staged mode rather than direct writes to production realms.

Human approval trigger: require a person to approve before an agent grants realm-admin or client-admin roles, rotates production client secrets or signing keys, deletes users or groups, or changes authentication flows. Those actions can lock out real people or weaken security for every connected app, so they should never be fully autonomous.

Audit and recovery: enable both login events and admin events (with "Include Representation") per realm so every administrative change is logged as JSON; forward them to your SIEM via the Event Listener SPI. After a questionable run, review the admin event log to see exactly what changed, restore the affected realm from a recent JSON export plus a database backup, and tighten the agent's service-account roles before re-enabling it.

Agent readiness verdict: adequate to strong for scoped administration. Keycloak's complete admin REST API, fine-grained roles, and detailed admin/login event logging give an agent real action surfaces with real auditability — but reversibility depends on your own backup discipline, and there is no built-in sandbox, so test against a non-production realm first.

## GDPR And Data Handling

- **Vendor jurisdiction:** Keycloak is an open-source project hosted by the Cloud Native Computing Foundation, part of the US-based Linux Foundation, since April 2023; it was previously stewarded by Red Hat. There is no first-party vendor selling a managed Keycloak cloud — any hosting or support provider you use is a separate entity with its own jurisdiction.
- **EU data region:** entirely your choice when self-hosted. Identity data lives wherever you run the server and its database, so EU residency is an infrastructure decision, not a vendor setting.
- **DPA:** not applicable to pure self-hosting, where you are the controller and processor. No project-level DPA exists. Require one from any managed host, support vendor, or third-party Keycloak-as-a-service provider before sending them personal data.
- **Subprocessor list:** not applicable to self-hosting. Ask any hosting, email (SMTP), and support providers in your deployment for theirs.
- **Most important diligence action:** confirm where your server, database, and backups physically sit, and that a realm import including real users restores cleanly — Keycloak holds the durable identity store, so your backup and restore procedure is the whole recovery story.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [Authentik](/tools/authentik/) — a newer self-hosted identity provider with a more modern admin UI and lower setup friction, if Keycloak's surface area feels heavier than your stack needs.
- [Zitadel](/tools/zitadel/) — an open-source IAM with a first-party EU-hostable managed cloud, if you want the sovereignty story without owning the servers.
- A managed SSO provider with a DPA and SLA, if admin capacity rather than licence cost is your real constraint.
- See the [scoring methodology](/methodology/) behind these judgments.
