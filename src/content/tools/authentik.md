---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_authentik
layout: layouts/article.njk
eyebrow: Tool Profile
title: Authentik
summary: An MIT-licensed, self-hostable identity provider (SSO, OIDC, SAML, LDAP, SCIM) from US vendor Authentik Security, positioned as an open-source alternative to Okta, Auth0, and Keycloak.
best_for: Technical European SMBs that want to self-host single sign-on and access workflows and keep identity data in EU infrastructure they control.
avoid_if: Teams that want a no-admin identity SaaS and have no one to own upgrades, backups, and access reviews.
permalink: false
source_ids:
  - source_authentik_overview_2026_06
seo:
  primary_query: Authentik review
  secondary_queries:
    - Authentik open source review
    - Authentik vs Keycloak
    - Authentik self hosted SSO
  search_intent: comparison
  target_question: Is Authentik a good identity and access tool for European SMBs?
  direct_answer: >-
    Authentik is a strong shortlist candidate for technical European SMBs that
    want self-hosted single sign-on (OIDC, SAML, LDAP, SCIM) and can keep
    identity data in EU infrastructure they control. The core is MIT-licensed
    and free; Enterprise is $5 per internal user per month. The catch: the
    vendor is US-based with no public DPA, and you own all the operations.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Authentik is an MIT-licensed, self-hostable identity provider for SSO, OIDC,
    SAML, LDAP, and SCIM. Self-hosting keeps identity data in EU infrastructure
    you choose, but the vendor is US-based, there is no public DPA, and you own
    upgrades, PostgreSQL backups, and access reviews.
  follow_up_questions:
    - What is Authentik best for?
    - Is Authentik free, and what does the Enterprise plan cost?
    - Can Authentik keep identity data in the EU?
    - What can an agent safely do through Authentik?
---

## Short Answer

Authentik is a self-hostable identity provider: single sign-on, OIDC, SAML, LDAP, SCIM, RADIUS, and a reverse-proxy outpost, all from one platform. Written mostly in Python and TypeScript and publicly released around 2020, its core is MIT-licensed and free, and it is widely used in the self-hosting community as an open alternative to Okta, Auth0, and Keycloak (roughly 22,000 GitHub stars and 342 releases on a near-monthly cadence). For a European SMB, the appeal is concrete: you can keep your users, credentials, and audit trail inside EU infrastructure you control. The catch is twofold. The project was created by a German developer, but the commercial vendor you would actually contract with, Authentik Security Inc., is a US public benefit corporation (launched in 2022 via Open Core Ventures) with no public DPA, and self-hosting means you own the monthly release cadence, the PostgreSQL database, backups, and access reviews. Identity is the keys to every other system, so unowned self-hosting here is a liability, not a saving.

## Best For

Technical European SMBs that want to centralise login across internal tools and customer-facing apps without renting that function from a US identity SaaS. Authentik fits best when someone on the team can run the infrastructure, document where identity data sits, and keep restore tests boring and routine. Because the core supports OIDC, SAML, LDAP, and SCIM, it can usually slot in front of both modern and legacy apps without per-protocol add-ons.

Pricing signal: the open-source build is free and genuinely complete for SSO across B2B and B2C use. The Enterprise edition is $5 per internal user per month (billed annually) plus $0.02 per external user per month, adding Google Workspace and Entra ID sync, enhanced audit logging, mTLS, and ticket support over $1,000. Enterprise Plus, with dedicated support, SLAs, and FIPS, starts at $20k annually. The free licence is a control signal, not a total-cost verdict once you count hosting and admin time.

## Avoid If

Teams that want a no-admin identity SaaS, or where nobody is clearly accountable for security patching, access reviews, and restore testing. Identity is the highest-blast-radius system you run; unmanaged self-hosting here can create more risk than a well-governed hosted provider like a managed Keycloak or a commercial IdP.

Setup burden is medium to high: you deploy via Docker Compose or Kubernetes, manage a PostgreSQL database and Redis, and stay current with a roughly monthly release train. Lock-in is low on paper because configuration exports to declarative YAML blueprints and state lives in standard PostgreSQL, but migration still depends on rehearsing a full restore, including the media and certificate directories that sit outside the database dump.

## Agent Fit

Delegatable actions: an agent can compile periodic access-review reports and flag dormant or never-logged-in accounts through the REST API, and it can reconcile group membership against an approved source of truth (for example, a CSV from HR) and propose changes. The full REST API and Terraform provider make these reads and dry-run diffs straightforward when credentials are scoped to read or staging only.

Human approval trigger: require a person to sign off before an agent grants or removes admin/superuser roles, rotates production OAuth2 or SAML signing credentials, edits an authentication flow, or applies a blueprint to the live instance. Those are the changes that can lock everyone out of everything downstream.

Audit and recovery: Authentik keeps a built-in audit log of model changes (enhanced in Enterprise), so after a questionable run you can identify which objects changed and who or what changed them. Recovery has two layers: re-apply a known-good YAML blueprint to reset flows, policies, and providers, or restore the PostgreSQL database from a pg_dump backup for full state. Rehearse both, and keep a separate recovery superuser outside the agent's reach.

Agent readiness verdict: adequate to strong for read and report tasks, and adequate for staged configuration changes, because the API, Terraform provider, granular RBAC, and audit log are all genuinely present. It stays limited for unattended production writes until you have tested blueprint apply-and-rollback and scoped tokens against your real deployment.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. The commercial entity is Authentik Security Inc., a US public benefit corporation headquartered in Philadelphia, PA (launched in 2022 as an Open Core Ventures company). The open-source project was created by a German developer, but the company you would contract with for Enterprise support is US-based.
- **EU data region:** controlled entirely by you when self-hosted. Identity data lives wherever your PostgreSQL and application servers run, so EU residency is your infrastructure choice, not a vendor setting. There is no managed EU region from the vendor.
- **DPA:** no public Data Processing Agreement was found at review time. None is needed for pure self-hosting, where you are the controller and processor, but request one from any managed host and from Authentik Security if you buy Enterprise support that touches your data.
- **Subprocessor list:** not published. The privacy policy states US-based operations and possible transfers to the US. Ask any hosting or support provider for their current list.
- **Most important diligence action:** confirm where your PostgreSQL database and backups physically sit, and prove that a clean restore (database plus blueprints plus media and certificates) actually works, because this system holds the credentials for everything else you run.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [Keycloak](/tools/keycloak/) — the mature, Red Hat-backed self-hostable IdP if you want a longer enterprise track record and broader community, at the cost of a heavier, less modern admin experience.
- [Authelia](/tools/authelia/) — a lighter self-hosted authentication and 2FA portal if you mainly need a forward-auth gate in front of a reverse proxy rather than a full OIDC/SAML identity provider.
- A managed commercial IdP (for example, an EU-hosted SSO service) if admin capacity is your real bottleneck and you would rather buy a DPA and uptime than run the platform yourself.
- See the [scoring methodology](/methodology/) behind these judgments.
