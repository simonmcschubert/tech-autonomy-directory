---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_authelia
layout: layouts/article.njk
eyebrow: Tool Profile
title: Authelia
summary: A lightweight, Apache-licensed authentication and authorization gateway that adds single sign-on and multi-factor login in front of self-hosted apps, with all identity data kept in your own infrastructure.
best_for: Technical European SMBs already running a reverse proxy who want self-hosted SSO and MFA in front of internal apps without sending identity data to a SaaS provider.
avoid_if: Teams that need a full identity provider with user lifecycle management, self-service flows, and a vendor support contract rather than a proxy-fronted access gateway.
permalink: false
source_ids:
  - source_authelia_overview_2026_06
seo:
  primary_query: Authelia review
  secondary_queries:
    - Authelia SSO self hosted
    - Authelia vs Authentik
    - Authelia for small business
  search_intent: comparison
  target_question: Is Authelia a good identity and access tool for European SMBs?
  direct_answer: >-
    Authelia is worth shortlisting for technical European SMBs that already run a reverse proxy and want self-hosted single sign-on plus multi-factor login in front of internal apps. It keeps all identity data in your own infrastructure under the Apache-2.0 license. The real catch is that it is a gateway, not a full identity provider: it has no managed cloud, no support contract, and you own backups, patching, and recovery.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Authelia is a lightweight, Apache-2.0 authentication and authorization server that adds SSO and MFA in front of self-hosted apps via your reverse proxy. It is OpenID Certified, keeps all data in your own database, and has no vendor cloud or DPA - so an EU operator gets strong control but owns all operations, backups, and recovery.
  follow_up_questions:
    - What is Authelia best for?
    - How is Authelia different from Authentik or Keycloak?
    - Where does Authelia store identity data?
    - What should a European SMB verify before using Authelia with personal data?
---

## Short Answer

Authelia is an open-source authentication and authorization server that sits beside your reverse proxy (nginx, Traefik, Caddy, HAProxy, Envoy) and gates access to the apps behind it. It provides single sign-on, multi-factor authentication (TOTP, WebAuthn/passkeys, Duo push), and rule-based access policies, and it is an OpenID Certified OpenID Connect 1.0 provider. Written primarily in Go (with a React/TypeScript portal) and licensed under Apache-2.0, it is small (a sub-20 MB container) and fast. For a European SMB, the appeal is real data ownership: usernames, sessions, and 2FA secrets stay in a database you run, and the project explicitly sends nothing to any external service.

The catch is what Authelia is not. It is a gateway, not a full identity provider. It has roughly 28,000 GitHub stars and an active release cadence, but it is maintained by a small core team with no corporate backer, no managed cloud, and no commercial support contract. You own deployment, the user directory, backups, and recovery from the first day.

## Best For

Technical teams that already run a reverse proxy and want to put SSO and MFA in front of internal tools, dashboards, and admin panels without adopting a heavy identity platform. Authelia works as a focused access layer: define users in a YAML file or point it at an existing LDAP/Active Directory, write access rules as code, and let one login portal cover everything behind the proxy. Self-hosting keeps the whole identity surface inside infrastructure you choose, which is a genuine sovereignty story for an EU operator.

Pricing signal: Authelia is free. There is no paid tier, no per-seat cost, and no managed cloud, this is fully open-source software funded by modest OpenCollective donations (backer tiers from $10/month, sponsor tiers from $50/month) rather than a commercial company. Your real cost is operations: hosting, a production database (PostgreSQL is recommended), upgrades on a roughly two-week release cadence, backups, monitoring, and the admin time to own all of it.

## Avoid If

Teams that need a full identity provider with user self-registration, password reset flows, group and lifecycle management, admin UIs, and a vendor you can call. Authelia deliberately does not manage user accounts when you back it with LDAP/AD, it authenticates against a directory you maintain elsewhere, so it adds a layer rather than replacing your directory. If you want an all-in-one IdP, [Authentik](/tools/authentik/), [Keycloak](/tools/keycloak/), or [Zitadel](/tools/zitadel/) are closer fits.

Setup burden is medium to high. You configure Authelia in YAML, wire it into your reverse proxy, choose a storage backend (SQLite for lite use, PostgreSQL for production), optionally add Redis for sessions, and manage an AES-GCM-256 encryption key whose loss can make stored secrets unrecoverable. Lock-in is low because the config is portable plain text and state lives in a standard SQL database, but migration still depends on your proxy, directory, and surrounding stack. There is also no completed third-party security audit yet; the project is openly seeking sponsorship for one.

## Agent Fit

Delegatable actions: because access rules and clients are declarative YAML and there is a CLI plus storage commands, an agent can prepare a pull request that adds an OIDC client or tightens an access-control rule for review, and it can generate access-review reports by reading the authentication logs to flag dormant or anomalous logins. Keep both in propose-and-review mode against a non-production config first.

Human approval trigger: require a person to approve before any change to access-control policy, before adding or widening an OIDC client's scopes or redirect URIs, and before rotating the storage encryption key or session secrets. These are the changes that can silently open or break authentication for every app behind the proxy.

Audit and recovery: Authelia logs authentication and authorization events (including username and source IP) to its own database and log output, so after a questionable change you can review the access log, diff the YAML config against version control, and roll back the config and database from a tested backup. Recovery is only as good as your discipline: keep config in Git, back up the database, and store the encryption key somewhere you can actually retrieve.

Agent readiness verdict: adequate for config-as-code and reporting tasks under review, but limited for autonomous operation, the safe surface is proposing changes and reading logs, not directly mutating live access policy. There is no native AI or MCP interface; the agent works through files, the CLI, and the OIDC/API surface.

## GDPR And Data Handling

- **Vendor jurisdiction:** Authelia is an independent community open-source project with no incorporated legal entity, created by Clément Michaud in 2016 and maintained by a small core team. There is no vendor that processes your data, because there is no hosted service. Confirm the jurisdiction of any third-party host or support firm you engage separately.
- **EU data region:** entirely your choice. Authelia is self-hosted only, so data resides wherever you deploy it; an EU-controlled environment is fully achievable and easy to verify because nothing leaves your infrastructure.
- **DPA:** not applicable to the project itself (no processor relationship). You will need a DPA from your hosting provider or any managed-operations vendor, not from Authelia.
- **Subprocessor list:** none from the project. The published privacy policy states the application uses only a session cookie needed to operate, logs username and IP for security-event auditing, stores that locally in your database, and shares nothing with third parties.
- **Most important diligence action:** treat the directory and database as the real data store. Document where personal data sits (your LDAP/AD, the SQL database, optional Redis), secure and back up the AES-GCM-256 encryption key, and get a DPA from whoever hosts the infrastructure.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, key management, and access reviews.

## Alternatives

- [Authentik](/tools/authentik/) — a self-hostable full identity provider with admin UI, user flows, and lifecycle management if you want more than a proxy-fronted gateway.
- [Keycloak](/tools/keycloak/) — the mature, widely deployed open-source IdP backed by Red Hat if you need enterprise breadth and a long track record, at the cost of weight and complexity.
- [Zitadel](/tools/zitadel/) — a modern open-source identity platform with a managed cloud option if you want self-service auth without owning all the operations yourself.
- See the [scoring methodology](/methodology/) behind these judgments.
