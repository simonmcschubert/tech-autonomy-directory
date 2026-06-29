---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_openldap
layout: layouts/article.njk
eyebrow: Tool Profile
title: OpenLDAP
summary: The veteran open-source LDAP directory server for self-hosted identity and authentication, with full data portability via LDIF but a real operations burden and no managed cloud.
best_for: Technical European teams that want a self-hosted directory for Linux authentication, application accounts, and group membership, and can own slapd operations or contract an EU support vendor.
avoid_if: Teams that want a friendly admin console, SaaS user lifecycle, or modern SSO/SCIM out of the box without running infrastructure.
permalink: false
source_ids:
  - source_openldap_overview_2026_06
seo:
  primary_query: OpenLDAP review
  secondary_queries:
    - OpenLDAP open source directory server
    - OpenLDAP for small business
    - OpenLDAP self hosted LDAP
  search_intent: comparison
  target_question: Is OpenLDAP a good identity and access tool for European SMBs?
  direct_answer: >-
    OpenLDAP is worth shortlisting for technical European SMBs that want a self-hosted LDAP directory for Linux authentication and application accounts, with full data ownership through portable LDIF export. It is a poor fit if you want a managed console, SaaS user lifecycle, or built-in SSO. The real trade-off is operations: the license is free, but slapd, schema, replication, and recovery all become your team's job.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    OpenLDAP is a mature, BSD-style-licensed, self-hosted LDAP directory server with strong data portability via LDIF, but no managed cloud and a meaningful operations burden, so it fits technical teams that can run slapd or contract an EU support vendor.
  follow_up_questions:
    - What is OpenLDAP best for?
    - Is OpenLDAP self-hostable and free?
    - How do you back up and export an OpenLDAP directory?
    - What should European SMBs verify before using OpenLDAP for identity?
---

## Short Answer

OpenLDAP is the long-running open-source implementation of LDAP, the directory protocol behind a lot of Linux authentication, shared address books, and application account stores. It started in 1998 from the University of Michigan reference code, is governed by the US-based OpenLDAP Foundation, and ships under the BSD-style OpenLDAP Public License. The server (`slapd`) runs only on infrastructure you operate; there is no vendor cloud. For a technical European SMB, the appeal is total control and portability: your whole directory exports to plain-text LDIF, and the data is yours. The catch is that everything else is yours too. There is no admin GUI, no SaaS user lifecycle, and no built-in SSO; you assemble schema, access rules, replication, backups, and patching yourself.

## Best For

Technical teams that need a self-hosted directory for Linux/Unix authentication (via PAM/SSSD), POSIX accounts and groups, mail-server lookups, or as the account backend behind tools like [Keycloak](/tools/keycloak/) or VPN and Wi-Fi RADIUS. It is most attractive when someone on the team is comfortable on the command line, can own `slapd` upgrades and access reviews, and wants a directory whose data they can move to another LDAP server later without a migration vendor.

Pricing signal: the software is free under the OpenLDAP Public License, with no per-seat or per-directory-object cost. The real spend is operations and, if internal depth is thin, a commercial support contract. Support is sold by third parties, not the project: Symas Corporation in the US and DAASI International GmbH in Tübingen, Germany are the established options, the latter useful if you want an EU contracting party.

## Avoid If

Teams that want a modern, friendly access console, automated joiner/mover/leaver flows, self-service password resets, or SSO and SCIM provisioning without building them. OpenLDAP is a protocol server, not an identity platform; those capabilities come from layers you add on top. Also avoid it where nobody is clearly accountable for security patching, replication health, and tested restores, because an unmanaged directory is a single point of failure for every system that authenticates against it.

Setup burden is medium to high. Schema design, access control lists, TLS, and `syncrepl` replication all reward LDAP knowledge and punish guesswork. Lock-in, by contrast, is low: LDIF export is vendor-neutral and other servers such as 389 Directory Server can ingest it. The friction in any future migration is schema, overlays, ACLs, and custom scripts, not the directory data itself.

## Agent Fit

Delegatable actions: an agent can generate access-review reports by reading the directory over LDAP and flagging dormant or orphaned accounts and stale group memberships, and it can prepare bulk changes as a reviewed LDIF file (for example, deprovisioning a list of leavers) rather than writing to the live directory directly. Both work well because OpenLDAP's data is highly structured and bulk operations through `ldapmodify`/`slapadd` are native.

Human approval trigger: require a person to approve before an agent commits any write that grants group membership tied to privileged access, modifies access control lists (ACLs) or `cn=config`, or rotates service-account credentials. A directory change is rarely visible until something breaks downstream, so the approval gate is what stops a quiet authentication outage.

Audit and recovery: enable the access log overlay (`slapo-accesslog`) so changes are themselves queryable LDAP entries, and keep regular `slapcat` LDIF exports plus an `mdb_copy` binary snapshot. After a questionable run, diff a fresh `slapcat` against the last good export to find changed entries, then restore with `slapadd` (use the `-w` flag if `syncrepl` replicas are involved, or replicas will assume they are already current). A tested LDIF restore is a genuine rollback path.

Agent readiness verdict: adequate for read, reporting, and staged bulk changes; limited for autonomous writes, because there is no native approval workflow, no webhooks, and audit logging is opt-in rather than on by default.

## GDPR And Data Handling

- **Vendor jurisdiction:** The OpenLDAP Foundation is a not-for-profit corporation registered in Nevada, USA. It develops the software but does not host or process your data; there is no SaaS to sign with. Any processor relationship is with a support or hosting vendor you choose (for example Symas in the US or DAASI International in Germany).
- **EU data region:** Entirely your decision. OpenLDAP is self-hosted, so the directory lives wherever you run `slapd`. Keep it on EU infrastructure, and an EU support vendor, if residency matters.
- **DPA:** None from the project, because it is not a processor. If you contract hosting or support, get a DPA from that vendor before they touch directories holding personal data.
- **Subprocessor list:** Not applicable to the project. Request one from any support, hosting, or managed-service vendor you engage.
- **Most important diligence action:** Treat the directory contents (names, emails, group memberships, sometimes employee identifiers) as personal data, document where `slapd` and its backups physically run, and get a DPA from any support or hosting partner before they hold that data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for encryption, access control, backups, and breach detection.

## Alternatives

- [Keycloak](/tools/keycloak/) — if what you actually want is modern SSO, OIDC/SAML, and a user-facing login experience; it can use OpenLDAP as a backend rather than replace it.
- [FreeIPA](/tools/freeipa/) — an integrated identity suite (directory, Kerberos, certificate authority, host management) for Linux fleets, trading OpenLDAP's minimalism for a batteries-included console and more opinionated structure.
- 389 Directory Server — the LDAP server Red Hat and SUSE now ship by default; a closer like-for-like swap if you want a maintained directory with stronger enterprise tooling and can consume LDIF.
- See the [scoring methodology](/methodology/) behind these judgments.
