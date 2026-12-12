---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_vaultwarden
layout: layouts/article.njk
eyebrow: Tool Profile
title: Vaultwarden
summary: An unofficial, lightweight Bitwarden-compatible password server in Rust that you self-host, giving small European teams a low-cost, EU-resident vault at the price of owning all security operations themselves.
best_for: Cost-sensitive European SMBs up to roughly 200 people who want a self-hosted, EU-resident password manager and have someone to own patching, backups, and restore tests.
avoid_if: Teams that need SAML/SCIM, a signed DPA, SOC 2 attestation, or a vendor to call when the password vault breaks.
permalink: false
source_ids:
  - source_vaultwarden_overview_2026_06
seo:
  primary_query: Vaultwarden review
  secondary_queries:
    - Vaultwarden vs Bitwarden self-hosted
    - Vaultwarden for small business
    - Vaultwarden self hosted password manager
  search_intent: comparison
  target_question: Is Vaultwarden a good identity and access tool for European SMBs?
  direct_answer: >-
    Vaultwarden is worth shortlisting for cost-sensitive European SMBs up to roughly 200 people who want a self-hosted, EU-resident password manager and have someone to own patching and backups. It runs the full Bitwarden client feature set from one lightweight container. The real catch: it is a volunteer project with no legal entity, no DPA, no SOC 2, and no SAML or SCIM.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Vaultwarden is an unofficial, AGPL-licensed Bitwarden-compatible server you self-host in a single lightweight container, unlocking organizations, 2FA, and attachments for free, but it ships no DPA, no SOC 2 audit, and no SAML/SCIM, so it fits small teams that own their own patching and backups.
  follow_up_questions:
    - What is Vaultwarden best for?
    - How is Vaultwarden different from official Bitwarden self-hosting?
    - Does Vaultwarden support SSO, SAML, or SCIM?
    - What should European SMBs verify before using Vaultwarden for company passwords?
---

## Short Answer

Vaultwarden is an unofficial, community-built password server written in Rust that speaks the full Bitwarden client API, so the official Bitwarden desktop, mobile, browser, and CLI apps all connect to it unchanged. Formerly called bitwarden_rs and AGPL-3.0 licensed, it runs the whole stack in a single lightweight container (tens of MB of RAM) instead of the official server's multi-container deployment, and it unlocks features Bitwarden gates behind paid self-host licences — organizations, 2FA, file attachments, Send, emergency access — at no cost.

For a European SMB, the appeal is concrete: a self-hosted, EU-resident vault that costs almost nothing in licence terms and works with first-party clients your staff already know. The catch is governance. It is maintained by volunteers with no legal entity, has no SOC 2 audit, no signed DPA to offer, and no SAML or SCIM. The licence is free; the operational and compliance burden is the price.

## Best For

Cost-sensitive European teams up to roughly 200 people who want their password vault inside infrastructure they control, in an EU region they choose, with first-party Bitwarden clients. It is strongest where you have at least one person who treats the instance as production: patching it, backing up the database, and actually testing a restore. The single-container footprint makes it cheap to run on a small VPS or existing homelab-grade hardware.

Pricing signal: the software is free under AGPL-3.0, and unlike official Bitwarden it charges nothing for organizations, 2FA, or attachments. Real cost is operational — budget for a small server (a single-container instance runs comfortably on a sub-€10/month VPS), TLS/reverse-proxy setup, backup storage, monitoring, and the admin hours to keep it patched. The project shipped many releases and several security advisories in recent months, so a working update process is not optional.

## Avoid If

Teams that need SAML, SCIM provisioning, Active Directory sync, or a vendor attestation for an audit. Native SSO via OpenID Connect only arrived in v1.35.0 (December 2025); SAML and SCIM remain out of scope, and there is no SOC 2 Type II report or signed DPA because there is no company behind the upstream code. If your compliance story requires those, official Bitwarden Enterprise (or another commercial manager) is the correct answer.

Also avoid it if nobody is clearly accountable for security updates and restore testing — an unpatched, internet-exposed password vault is worse than a governed SaaS one, and the project itself declines to endorse public instances. Setup burden is medium: one container is easy, but TLS, the Argon2-hashed admin token, backups, and hardening are all on you. Lock-in is low — exports import straight into official Bitwarden — but migration still means moving a live secrets store carefully.

## Agent Fit

Delegatable actions: an agent can run scheduled backups of the SQLite/MySQL/PostgreSQL database plus the attachments and RSA-key folders, verify the dump, and ship it to off-site storage; and it can poll the `/admin` diagnostics and version endpoint to flag when a new release or security advisory means you are behind on patches. Both are read-or-copy operations against a tightly scoped instance, not vault edits.

Human approval trigger: require a person before any agent invites or disables users, resets a member's account from the admin panel, changes organization membership, or rotates the admin token — these are master-of-the-keys actions where a silent mistake locks people out of every credential they own.

Audit and recovery: organization-level event logs record member and item actions, and the admin backend shows users and orgs, but logging is thinner than a commercial IAM platform and there is no built-in point-in-time rollback. Recovery is your tested database restore: stop the service, replace the db file, delete any stale WAL file, restart. After a bad run, check event logs and admin actions, restore from the most recent verified backup, and narrow the agent's reach before re-enabling.

Agent readiness verdict: limited. Vaultwarden has an API and CLI surface and is reversible through disciplined backups, but the absence of webhooks, fine-grained API scopes, and rich audit trails means agents should stay on operational chores (backup, patch-watch, reporting), not vault mutations.

## GDPR And Data Handling

- **Vendor jurisdiction:** none in the usual sense — Vaultwarden is an unofficial, volunteer-led project maintained by Daniel García and contributors, with no legal entity. There is no vendor to contract with; any hosting, support, or managed-service provider you bring in is a separate vendor whose jurisdiction you must assess.
- **EU data region:** entirely your choice. There is no vendor cloud and no default region; self-hosting on EU infrastructure keeps all vault data inside an EU-controlled environment you own.
- **DPA:** none available from the project, because there is no controller/processor relationship with it. If you use a managed Vaultwarden host or a cloud provider, get the DPA from that provider.
- **Subprocessor list:** not applicable upstream; for self-hosting, your subprocessors are whatever infrastructure (server host, backup storage, email relay) you choose, so document them yourself.
- **Most important diligence action:** treat this as a security-operations decision, not a procurement one — confirm who owns patching against the project's advisory stream, where the encrypted database and backups live, and run a real restore test before putting company secrets in it.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for patching, backups, hardening, and access reviews.

## Alternatives

- [Authentik](/tools/authentik/) — a self-hostable identity provider if your real need is SSO, SAML, and provisioning rather than a shared password vault; pair it with Vaultwarden via OpenID Connect.
- Official Bitwarden self-hosted or Enterprise — the supported route when you need a signed DPA, SOC 2 attestation, SAML/SCIM, and a vendor to call, at the cost of a heavier deployment and paid licences.
- [Authelia](/tools/authelia/) — a lightweight self-hosted authentication and access-control layer to sit in front of internal apps, complementary to a password manager rather than a replacement.
- See the [scoring methodology](/methodology/) behind these judgments.
