---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_passbolt_community
layout: layouts/article.njk
eyebrow: Tool Profile
title: Passbolt Community
summary: An AGPL-licensed, self-hostable team password manager from a Luxembourg vendor, with end-to-end OpenPGP encryption, granular sharing, and an Open API for credential automation.
best_for: European teams that want a self-hosted, end-to-end-encrypted shared credential vault with role-based folder sharing and an Open API, and have someone to own keys, backups, and updates.
avoid_if: Teams that want a consumer-simple, hands-off password app, or that cannot staff OpenPGP key management and self-host operations.
permalink: false
source_ids:
  - source_passbolt_community_overview_2026_06
seo:
  primary_query: Passbolt Community review
  secondary_queries:
    - Passbolt Community open source review
    - Passbolt self hosted password manager
    - Passbolt for small business
  search_intent: comparison
  target_question: Is Passbolt Community a good identity and access tool for European SMBs?
  direct_answer: >-
    Passbolt Community is worth shortlisting for European SMBs that want a self-hosted, end-to-end-encrypted team password manager with role-based sharing and an Open API. It fits teams that can own OpenPGP key management, backups, and updates. The real catch is recovery: lose the server key or a user's private key and backups can become unrecoverable, so key escrow and restore drills matter more than features.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Passbolt Community is a free, AGPL-3.0 self-hosted team password manager from Passbolt SA in Luxembourg, with end-to-end OpenPGP encryption, granular folder sharing, KDBX/CSV export, and an Open API. It suits European SMBs that can own key management and operations; the managed cloud adds EU-region and sovereign hosting options.
  follow_up_questions:
    - What is Passbolt Community best for?
    - Is Passbolt Community free and self-hostable?
    - Where is Passbolt's managed cloud data stored?
    - What should European SMBs verify before using Passbolt with personal data?
---

## Short Answer

Passbolt Community is a free, AGPL-3.0 team password manager you self-host, built around end-to-end OpenPGP encryption so the server never sees plaintext secrets. It is made by Passbolt SA, a Luxembourg company founded in 2016, and the open-source edition gives unlimited users, folder-based sharing, multi-factor authentication, browser extensions, a CLI, and an Open API at no licence cost. For a European SMB, the appeal is a credential vault that stays on infrastructure you control, from a vendor inside the EU. The real catch is the encryption model itself: recovery depends on OpenPGP key material, so if you lose the server private key or a departing employee's private key, an otherwise valid backup can be unrecoverable. That makes key escrow and restore testing the decisive operational task, not the feature list.

## Best For

European teams that want a shared credential vault they actually control, with role-based access to private and shared folders, and that can put someone in charge of keys, updates, and backups. The end-to-end encryption and self-hosting story is genuine: the server holds only encrypted secrets, and self-hosting under AGPL keeps the whole deployment inside infrastructure you choose. It is a strong fit for IT teams replacing spreadsheet or browser-stored passwords with something auditable.

Pricing signal: the Community edition is free with unlimited users under AGPL-3.0. If you outgrow self-hosting, Passbolt Pro (self-hosted, adds LDAP, SSO, and account recovery) is about EUR 4.5 per user per month billed annually with a 10-user minimum, and the managed Cloud Business plan is about EUR 5 per user per month with a 7-day trial. A Sovereign cloud plan at about EUR 7 per user per month runs in a Luxembourg private data center. The free licence is a control signal, not proof of lower total cost once you count hosting, key management, and admin time.

## Avoid If

Teams that want a consumer-simple, install-and-forget password app, or that cannot staff the operational reality of a self-hosted, key-based system. Avoid the Community edition when nobody clearly owns security updates, OpenPGP key custody, access reviews, and tested restores; an unmanaged self-hosted vault of every company credential is a larger risk than a well-governed hosted tool. SSO, LDAP provisioning, and account recovery are Pro and Cloud features, not Community ones, so plan around that if centralized identity matters.

Setup burden is medium to high: server provisioning, GPG configuration, TLS, upgrades, and backup of both the database and the key material are your team's job. Lock-in is comparatively low on the data side, since exports use the open KDBX and CSV formats, but migration still depends on re-establishing keys, group structures, and any CLI or API automation you built around it.

## Agent Fit

Delegatable actions: an agent can generate access-review reports by reading the audit trail and group memberships through the Open API, and flag dormant users or stale shared folders for cleanup. With the CLI it can also create or template new shared folders for a project from an approved spec. Keep these read-and-propose by default rather than letting the agent grant access directly.

Human approval trigger: require a person to sign off before granting or removing folder access, promoting a user to admin, rotating production secrets, or running any bulk permission change. Credential access is exactly the surface where a silent agent error becomes a security incident.

Audit and recovery: Passbolt records an action log of logins, resource and permission changes, and sharing events; after a questionable agent run, review that log alongside group membership and recovery accounts, then restore affected secrets from a tested backup. Recovery is only real if you have escrowed the server key and verified a full restore beforehand, because the encrypted database alone is not enough.

Agent readiness verdict: adequate for read-and-report and templated provisioning through the Open API and CLI, but limited for autonomous credential changes given the security blast radius and the manual restore path. Treat the API and CLI as capable action surfaces gated behind tight human approval.

## GDPR And Data Handling

- **Vendor jurisdiction:** Passbolt SA, a company registered in the Grand Duchy of Luxembourg (EU), founded in 2016. The managed Cloud edition is governed by Passbolt's Cloud customer terms and DPA.
- **EU data region:** self-hosting the Community edition keeps the vault wherever you deploy it; the managed Cloud Business plan is hosted in Belgium and Germany on Google Cloud, and the Sovereign and Enterprise plans run in a Luxembourg sovereign private data center.
- **DPA:** a public Cloud-edition Data Processing Agreement is available at passbolt.com/terms/cloud/dpa (last updated March 2026); a signed copy can be requested. Self-hosting makes you the controller and processor, so no Passbolt DPA applies to the data itself.
- **Subprocessor list:** named in the privacy policy rather than a standalone page, including Google Cloud (hosting), Cloudflare, AWS SES, Stripe and Chargebee (billing), HubSpot, and Matomo. Confirm the current set for any managed plan.
- **Most important diligence action:** decide the deployment model first. If residency and control matter most, self-host in your own EU infrastructure and build key escrow plus restore drills; if you use the managed cloud, get the DPA, subprocessor list, and chosen region (Business vs Sovereign) in writing.

This is not legal advice and does not certify GDPR compliance. The end-to-end encryption reduces server-side exposure, but it shifts the hardest responsibility, key custody and recoverability, onto your team.

## Alternatives

- Bitwarden — a widely adopted open-source password manager with a polished hosted option and self-hostable server, if you want broader platform maturity and easier onboarding than Passbolt's key-based model.
- [Vaultwarden](/tools/vaultwarden/) — a lightweight self-hosted Bitwarden-compatible server, if you want low-footprint self-hosting and the Bitwarden client ecosystem rather than Passbolt's OpenPGP architecture.
- [Keycloak](/tools/keycloak/) — if your real need is single sign-on and identity federation rather than a shared secret vault.
- See the [scoring methodology](/methodology/) behind these judgments.
