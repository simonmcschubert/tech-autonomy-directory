---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_urbackup
layout: layouts/article.njk
eyebrow: Tool Profile
title: UrBackup
summary: A self-hosted, AGPL-licensed client/server backup system that combines file and full disk-image backups with bare-metal restore, built and supported from Germany.
best_for: Small European teams with sysadmin capacity that want to back up Windows, Linux, and macOS endpoints and servers on their own infrastructure, with full image-level restore and EU-controlled storage.
avoid_if: Teams that want a managed, SaaS-first backup service with vendor-run storage, polished onboarding, and a support SLA rather than self-hosted software to operate themselves.
permalink: false
source_ids:
  - source_urbackup_overview_2026_06
seo:
  primary_query: UrBackup review
  secondary_queries:
    - UrBackup self hosted backup
    - UrBackup for small business
    - UrBackup open source review
  search_intent: comparison
  target_question: Is UrBackup a good backup and resilience tool for European SMBs?
  direct_answer: >-
    UrBackup is worth shortlisting for European SMBs with in-house sysadmin capacity that want self-hosted file and image backups for Windows, Linux, and macOS, with bare-metal restore and EU-controlled storage. It is free, AGPL-licensed, and built in Germany. The real catch is operational: it is largely a one-developer project you must host, patch, monitor, and restore-test yourself.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    UrBackup is a free, AGPL-3.0 self-hosted client/server backup system from German vendor Infscape UG, combining file and disk-image backups with bare-metal restore for Windows, Linux, and macOS; it is well-suited to EU SMBs that can self-host, but it carries single-maintainer and self-operation risk.
  follow_up_questions:
    - What is UrBackup best for?
    - Is UrBackup free and open source?
    - Where is UrBackup's data stored and who is behind it?
    - What should European SMBs verify before relying on UrBackup?
---

## Short Answer

UrBackup is a free, open-source client/server backup system that does file backups and full disk-image backups in one tool, with a web dashboard, deduplication across clients, and bare-metal restore from a bootable USB stick. It runs servers on Windows, Linux, FreeBSD, and NAS boxes, and backs up Windows, macOS, and Linux clients. Licensed under AGPL-3.0 and maintained since 2011 by Martin Raiber through the German company Infscape UG (Ulm), it reports over 21,000 active server instances. For a European SMB, the appeal is straightforward: real backups on infrastructure you control, in the EU if you want, at zero licence cost. The catch is that it is essentially a single-maintainer project you must host, patch, monitor, and test restores on yourself, so the saving is in licence fees, not in operational effort.

## Best For

Small European teams that already run their own servers or NAS and want endpoint and server backup under their own control. The combination of incremental file backups plus periodic full disk images is the strong point: you can recover a single deleted file from the web UI or Explorer, and you can rebuild a dead machine from a bare-metal image restore. Deduplication keeps storage sane when many clients share the same files, and internet-mode backups cover laptops that leave the office.

Pricing signal: the core software is free under AGPL-3.0, with no per-seat licence. The only paid pieces are optional Infscape add-ons - a Windows Changed Block Tracking driver at about EUR 15.50 per client (excl. VAT) to speed up image backups, a Hyper-V client, and cloud appliances on AWS/Azure (roughly USD 0.012-0.023 per GB/month for storage). Your real budget line is storage hardware and admin time, not the licence.

## Avoid If

Teams that want a managed backup service where a vendor runs the storage, handles onboarding, and stands behind a support SLA. UrBackup is software you operate; there is no first-party SaaS with a support contract by default, and the project is concentrated around one developer plus a small German UG. If nobody on your side owns patching, storage capacity, and regular restore tests, an unmanaged UrBackup install can quietly become an untested backup that fails you on the day you need it.

Setup burden is medium and squarely sysadmin-flavoured: install and harden the server, push clients, plan storage and retention, and rehearse a full restore. Lock-in is low - backups sit as ordinary files and disk images on a filesystem you control - but migration still means moving the server, its storage volume, and its database together, so plan that move rather than assuming a one-click export.

## Agent Fit

Delegatable actions: an agent can poll the server web API (REST-style, with community Python and Node.js wrappers) to summarise backup status, surface clients that have missed their last backup window, and flag jobs that failed or have stale image backups. It can also drive read-only restore browsing via `urbackupclientctl browse` to confirm a recovery point exists before a human acts. Keep these to reporting and verification, scoped to a service account with least privilege.

Human approval trigger: require a person to sign off before deleting backups or storage paths, changing retention or cleanup settings, removing a client, or triggering a restore that overwrites live data. Those are the actions that can turn an automation glitch into permanent data loss.

Audit and recovery: the server logs backup activity, client status, and job history in the web interface, and backups themselves are your recovery path - a known-good image plus the urbackupclientctl restore flow lets you roll a machine back. After a questionable agent run, check recent job and settings changes, confirm retention was not altered, verify a recent backup is still intact, and tighten the service account before re-enabling automation.

Agent readiness verdict: adequate for monitoring and verification, limited for autonomous mutation - the API and Lua post-backup HTTP hooks are usable but thin, there is no OAuth, MCP, or fine-grained scoped token model, so keep agents in a read-and-alert role rather than letting them change backup configuration.

## GDPR And Data Handling

- **Vendor jurisdiction:** UrBackup is AGPL-3.0 open-source software; the commercial entity behind it is Infscape UG (haftungsbeschraenkt), Ulm, Germany (Amtsgericht Ulm HRB 733168, managing director Martin Raiber) - an EU/German vendor, not a US one.
- **EU data region:** because UrBackup is self-hosted, you choose where the server and backup storage live, so data can stay entirely within EU infrastructure you control. Infscape's optional AWS/Azure cloud appliances inherit those providers' regions - pick the region explicitly if you use them.
- **DPA:** none is needed for pure self-hosting, since no vendor processes your backup data. Request a Data Processing Agreement only if you buy a managed cloud appliance or hosting where a third party handles the data; no public DPA was found at review time.
- **Subprocessor list:** not applicable to self-hosted use. If you use the cloud appliances, AWS or Azure is the underlying subprocessor - confirm the list and region in writing.
- **Most important diligence action:** decide and document where the server and backup storage physically sit, then prove the chain works by running a real bare-metal restore test on EU-hosted infrastructure before trusting it with personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for storage security, patching, encryption, and restore testing.

## Alternatives

- [Restic](/tools/restic/) - a scriptable, encrypted, deduplicating file-backup tool if you want simpler command-line backups to local or object storage rather than UrBackup's client/server console and disk-image backups.
- [BorgBackup](/tools/borgbackup/) - another self-hosted, deduplicating, encrypted backup tool if you prefer a battle-tested CLI for servers over a web console and bare-metal imaging.
- [Duplicati](/tools/duplicati/) - a self-hosted, GUI-driven option that backs up to a wide range of cloud and local targets if endpoint-friendly setup matters more than full disk-image restore.
- See the [scoring methodology](/methodology/) behind these judgments.
