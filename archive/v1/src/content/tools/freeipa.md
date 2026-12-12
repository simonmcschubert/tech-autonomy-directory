---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_freeipa
layout: layouts/article.njk
eyebrow: Tool Profile
title: FreeIPA
summary: An open-source, self-hosted identity, policy, and audit system for Linux and Unix fleets, bundling LDAP, Kerberos, a certificate authority, DNS, and host-based access control under one management layer.
best_for: Teams running Linux-heavy infrastructure that want self-hosted central identity, single sign-on, and host-level access control with no vendor in the data path.
avoid_if: Teams that mainly need SaaS app SSO, social login, or a managed identity provider without running their own servers.
permalink: false
source_ids:
  - source_freeipa_overview_2026_06
seo:
  primary_query: FreeIPA review
  secondary_queries:
    - FreeIPA open source review
    - FreeIPA for small business
    - FreeIPA self hosted identity management
  search_intent: comparison
  target_question: Is FreeIPA a good identity and access tool for European SMBs?
  direct_answer: >-
    FreeIPA is a strong fit for European SMBs running Linux servers that want self-hosted central identity, Kerberos single sign-on, and host-based access control with no vendor in the data path. It is free and GPL-licensed, but the real cost is operations: you own patching, replicas, backups, and CA key custody. It is a poor fit if you mainly need managed SaaS app SSO or social login.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    FreeIPA is a free, GPLv3, self-hosted identity, policy, and audit system for Linux/Unix fleets, the upstream of Red Hat Identity Management. It gives full data sovereignty because nothing leaves your servers, but you own all operations, and there is no native SaaS app-SSO layer.
  follow_up_questions:
    - What is FreeIPA best for?
    - Is FreeIPA the same as Red Hat Identity Management?
    - How do you back up and restore FreeIPA?
    - What should European SMBs verify before relying on FreeIPA?
---

## Short Answer

FreeIPA is an open-source, self-hosted identity, policy, and audit (IPA) system for Linux and Unix environments. It bundles a 389 Directory Server LDAP store, MIT Kerberos for single sign-on, a Dogtag certificate authority, BIND-based DNS, and host-based access control (HBAC) under one web and command-line management layer. It is the upstream project for Red Hat Identity Management, sponsored and primarily built by Red Hat, and has been a de facto standard for centralized Linux identity since its 2008 release. For a European SMB, the appeal is total data sovereignty: identity data never leaves servers you control, and there is no vendor processor in the path. The catch is that FreeIPA is infrastructure, not a product you sign up for. You run the servers, the replicas, the backups, the upgrades, and you hold the CA keys. It is also Linux-centric: it integrates with Active Directory via trusts, but it is not a SaaS app-SSO or social-login provider.

## Best For

Teams running Linux-heavy infrastructure that want one place to manage users, groups, hosts, Kerberos single sign-on, sudo rules, and machine certificates, all on servers they own. If your engineers already live in RHEL, AlmaLinux, Rocky, Debian, or Ubuntu, FreeIPA gives you enterprise-grade central identity without sending a single identity record to a third party. It is most attractive when someone on the team can own replica topology, backup discipline, and restore testing, and when host-level access control (who can log into which server) matters as much as app login.

Pricing signal: FreeIPA itself is free and GPL-3.0 licensed, with no per-seat cost and no usage tier. The real spend is operational, plus optional support. If you want a vendor SLA, the supported path is Red Hat Identity Management bundled with a RHEL subscription, which is a separate commercial relationship. Budget for hosting, two or more replicas for resilience, backup storage, monitoring, and admin time rather than a licence line item.

## Avoid If

Teams that mainly need SaaS application SSO (Google Workspace, Microsoft 365, SaaS dashboards), social login, or a managed identity provider they never have to patch. FreeIPA can front modern web SSO, but only with extra components (for example an OIDC/SAML bridge), and that is real engineering, not a toggle. Avoid it when no one is clearly accountable for security updates, certificate renewals, replica health, and restore testing: an unmanaged, unpatched identity server is a bigger risk than a well-governed hosted IdP.

Setup burden is medium to high. Standing up a primary server plus replicas, integrating clients via SSSD, and wiring HBAC and sudo rules is a project, not an afternoon. Lock-in is moderate: LDAP data exports cleanly as LDIF and ipa-to-ipa migration is documented, but moving off FreeIPA entirely means re-mapping Kerberos principals, HBAC rules, sudo policy, and CA-issued certificates onto whatever replaces it. One sharp operational edge: a backup must be restored to a host with the same fully qualified domain name as the original, so plan your hostname and DNS strategy before you need a restore.

## Agent Fit

Delegatable actions: an agent can run scheduled access-review reports from the JSON-RPC API or `ipa` CLI (list users, group memberships, roles, and dormant or never-logged-in accounts), and it can perform routine, low-risk lifecycle tasks such as adding a new joiner to standard groups or creating host entries for newly provisioned servers, when inputs and target groups are tightly scoped. The Ansible `freeipa.ansible_freeipa` and `community.general.ipa_*` modules make these actions declarative and reviewable in version control, which is the right way to let an agent operate here.

Human approval trigger: require a person to approve before granting admin or privileged roles, modifying HBAC rules that open server access, rotating or revoking CA certificates, or deleting users and hosts. Those changes can lock people out or expose machines, so they belong behind a human gate even when an agent prepares the change.

Audit and recovery: FreeIPA's API audit design lets auditors see who ran which API call and when (for example who added a user or revoked a certificate), and LDAP/Kerberos logs record authentication. After a questionable agent run, review recent role and HBAC changes, check certificate issuance, and if needed restore from a tested `ipa-backup` (full or data-only). The combination of declarative Ansible changes, API audit, and a recent backup gives a genuine rollback path, though native audit logging is partial and often benefits from shipping logs to external SIEM.

Agent readiness verdict: adequate to strong for read and routine lifecycle automation through the API, CLI, and Ansible; keep privileged and access-policy changes behind human approval, because identity changes are high-blast-radius and not all are trivially reversible.

## GDPR And Data Handling

- **Vendor jurisdiction:** FreeIPA is a community open-source project sponsored and primarily developed by Red Hat, Inc. (US). Crucially, FreeIPA ships no hosted service, so for self-hosted use there is no vendor processor and no data leaves your infrastructure.
- **EU data region:** entirely your choice. Run the servers and replicas in EU data centres and all identity, Kerberos, and certificate data stays in the EU. There is no managed-cloud region to verify because there is no managed cloud.
- **DPA:** not applicable for self-hosting, because there is no processor to sign one. If you buy Red Hat Identity Management support or use a managed hosting provider, get a DPA from that party.
- **Subprocessor list:** not applicable for the self-hosted project; if you contract hosting or Red Hat support, request the relevant subprocessor terms from that vendor.
- **Most important diligence action:** treat FreeIPA as you would any system holding all your credentials. Confirm where replicas physically run, lock down and back up the CA key material, test `ipa-restore` end to end, and ship audit and authentication logs somewhere tamper-resistant before you rely on them.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, certificate lifecycle, backups, and access reviews.

## Alternatives

- [Authentik](/tools/authentik/) — a self-hostable identity provider focused on modern web app SSO (OAuth2, SAML, OIDC) and social login, a better fit when your priority is fronting SaaS and web apps rather than Linux host identity.
- [Authelia](/tools/authelia/) — a lightweight self-hosted authentication and 2FA gateway for protecting web services, much simpler than FreeIPA when you only need an SSO portal in front of apps, not full directory, Kerberos, and certificate management.
- Red Hat Identity Management — the supported downstream of FreeIPA itself, worth considering when you need a vendor SLA and are already a RHEL subscriber rather than running the upstream unaided.
- See the [scoring methodology](/methodology/) behind these judgments.
