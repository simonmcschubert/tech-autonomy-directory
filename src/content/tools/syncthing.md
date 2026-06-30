---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_syncthing
layout: layouts/article.njk
eyebrow: Tool Profile
title: Syncthing
summary: An open-source, fully peer-to-peer continuous file-sync tool that keeps data on devices you control, with no vendor in the middle, but it is sync, not backup.
best_for: Small European teams that want continuous, encrypted file sync between their own devices and servers without handing data to a cloud vendor.
avoid_if: Teams that need versioned, restorable backups, central administration, or a hands-off managed service.
permalink: false
source_ids:
  - source_syncthing_overview_2026_06
seo:
  primary_query: Syncthing review
  secondary_queries:
    - Syncthing open source file sync
    - Syncthing for small business
    - Syncthing self hosted backup
  search_intent: comparison
  target_question: Is Syncthing a good backup and resilience tool for European SMBs?
  direct_answer: >-
    Syncthing is worth shortlisting for European SMBs that want continuous, end-to-end-encrypted file sync between their own devices with no cloud vendor holding the data. It is fully peer-to-peer, MPL-licensed, and free. The catch: it is sync, not backup, so deletions and corruption propagate unless you configure file versioning and a separate, tested backup.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Syncthing is a free, open-source, peer-to-peer file-sync tool maintained by a Swedish non-profit; it keeps data on devices you control with TLS encryption end-to-end, but it is sync rather than backup, so pair it with file versioning and a separate tested backup before relying on it.
  follow_up_questions:
    - What is Syncthing best for?
    - Is Syncthing a backup tool or a sync tool?
    - Where does Syncthing store data and who can see it?
    - What should European SMBs verify before using Syncthing?
---

## Short Answer

Syncthing is a continuous file-synchronization tool that keeps your files in sync across the devices and servers you choose, with no cloud vendor in between. It is open-source under MPL-2.0, maintained by the Syncthing Foundation (a Swedish non-profit), first released in 2013, and carries roughly 76,000 GitHub stars. Every transfer is TLS-encrypted directly between your devices, and the optional global discovery and relay servers can be switched off entirely for a fully closed network. For a European SMB, the appeal is real data control without a subscription or a third party holding your files. The catch is fundamental: Syncthing is sync, not backup. A deleted, encrypted, or corrupted file replicates to every node in seconds unless you have configured file versioning and a separate backup.

## Best For

Small European teams that want continuous, encrypted sync of working files between their own machines, a home or office server, and a VPS they control, without trusting a SaaS to hold the data. It is a strong fit when you can run the nodes yourself, keep discovery and relay disabled if you want a closed network, and treat it as the transport layer rather than the safety net. Because files stay in native form on disk, there is no proprietary container and no migration step if you ever leave.

Pricing signal: the software is free under MPL-2.0 with no per-seat or per-device fee. The only paid option is commercial support from Kastelo AB (the company that employs Syncthing's founder and several maintainers), sold as Standard or Premium tiers by quote rather than published price. Budget for your own hosting, storage, and admin time, not for licences.

## Avoid If

Teams that actually need backups. Syncthing has no versioned, point-in-time restore by default; it mirrors current state, so accidental deletions and ransomware encryption propagate to every device. It also offers no central administration console, no user accounts or role-based permissions, and no managed service. Avoid it as your only data-protection layer, and avoid it where nobody owns device pairing, updates, and restore testing.

Setup burden is moderate: each device runs its own instance and you pair them by exchanging device IDs and accepting folders on both ends. Lock-in is essentially zero (files never leave native format), which is a genuine advantage, but that same design means a sync mistake has no vendor undo button.

## Agent Fit

Delegatable actions: an agent can poll the REST and Event API to report sync health, flag devices that have been disconnected or out of sync past a threshold, and surface folders showing conflicts or rejected items. It can also drive bulk configuration through the config endpoints, for example adding or pausing folders across nodes from a reviewed template.

Human approval trigger: require a person to approve before an agent removes a folder, deletes or unshares a device, disables file versioning, or changes the "send only / receive only" mode on a folder, since any of these can silently stop protecting or start propagating data across every node.

Audit and recovery: Syncthing exposes an event stream and per-folder status through the API, and file versioning (Trash Can, Simple, or Staggered) is the local rollback path if it has been enabled in advance. After a bad run, inspect the event log and folder status, recover prior file versions from the versioning folder, restore from your separate backup if needed, and re-pair or re-share affected folders. Note there is no central, tamper-evident audit log across the fleet, only per-node events and logs.

Agent readiness verdict: adequate for monitoring and configuration automation through a clean JSON REST API, but limited for autonomous write actions because there are no granular permissions, no native webhooks (events are poll-only), and no fleet-wide audit trail.

## GDPR And Data Handling

- **Vendor jurisdiction:** Sweden (EU). Syncthing is maintained by the Syncthing Foundation, a registered Swedish non-profit in Malmö; commercial support is sold separately by Kastelo AB, a Swedish limited company.
- **EU data region:** entirely your choice. Data lives only on the nodes you run and transfers TLS-encrypted directly between them, so residency depends on where you place devices. Disable global discovery and relay to keep traffic on your own network.
- **DPA:** none published, and for pure peer-to-peer self-hosting there is usually no processor to sign one; request a DPA from Kastelo or any host/VPS provider you use if they touch personal data.
- **Subprocessor list:** not published. There is no SaaS backend, but the optional default discovery and relay servers are third-party infrastructure; disable them or run your own if you do not want that exposure.
- **Most important diligence action:** confirm whether discovery/usage-reporting/relay are disabled, and configure file versioning plus a separate, tested backup before you trust Syncthing with any data you cannot afford to lose to propagated deletion.

This is not legal advice and does not certify GDPR compliance. The peer-to-peer design keeps data in your hands but also makes your team responsible for backups, restore tests, device key management, and patching.

## Alternatives

- [Seafile](/tools/seafile/) — if you want self-hosted sync with a central server, user accounts, and web access rather than pure peer-to-peer device sync.
- [restic](/tools/restic/) or [BorgBackup](/tools/borgbackup/) — if what you actually need is versioned, deduplicated, restorable backups instead of live mirroring; pair one of these with Syncthing.
- [Nextcloud](/tools/nextcloud/) — if you want EU-hostable file sync plus sharing, collaboration, and admin controls in one managed-style platform.
- See the [scoring methodology](/methodology/) behind these judgments.
