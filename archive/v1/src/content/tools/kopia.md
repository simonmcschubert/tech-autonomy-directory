---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_kopia
layout: layouts/article.njk
eyebrow: Tool Profile
title: Kopia
summary: A free, Apache-2.0 backup tool that creates encrypted, deduplicated snapshots to storage you choose (S3, Azure, B2, SFTP, NAS, or local), with mandatory client-side encryption and no vendor service in the middle.
best_for: Technically capable European SMBs that want self-managed, end-to-end-encrypted backups to a storage backend they control, with no per-device fee and no vendor lock-in to a SaaS.
avoid_if: Teams that want a managed backup service with a console, support SLA, SSO, and central audit trail rather than a tool they run and monitor themselves.
permalink: false
source_ids:
  - source_kopia_overview_2026_06
seo:
  primary_query: Kopia review
  secondary_queries:
    - Kopia backup open source review
    - Kopia for small business
    - Kopia vs Restic
  search_intent: comparison
  target_question: Is Kopia a good backup and resilience tool for European SMBs?
  direct_answer: >-
    Kopia is a strong fit for technically capable European SMBs that want free,
    Apache-2.0 backups with mandatory client-side encryption to storage they
    choose (S3, Azure, B2, SFTP, NAS, or local). There is no per-device fee and
    no vendor service holding your data. The catch is that it is a tool, not a
    managed service: you own key recovery, restore testing, and monitoring, and
    a lost repository password is unrecoverable by design.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Kopia is a free, Apache-2.0 backup tool that makes encrypted, deduplicated
    snapshots to the storage backend you pick, encrypting everything client-side
    before it leaves your machine. It is excellent for self-managed control and
    sovereignty, but it is not a managed service: you own the encryption
    password, restore testing, and monitoring, and a lost password means lost
    backups.
  follow_up_questions:
    - What is Kopia best for?
    - Is Kopia free and self-hostable?
    - Where does Kopia store backups and does data stay in the EU?
    - What should European SMBs verify before relying on Kopia?
---

## Short Answer

Kopia is a free, open-source backup tool that creates encrypted, compressed, and deduplicated snapshots and sends them to a storage backend you choose: Amazon S3 and S3-compatible object storage, Azure Blob, Backblaze B2, Google Cloud Storage, SFTP, WebDAV, rclone-supported providers, network-attached storage, or a local disk. It is written in Go, licensed Apache-2.0, and was created in 2019 by Jarek Kowalski. With roughly 13,500 GitHub stars and steady releases (v0.23.1 in June 2026), it sits alongside Restic and Borg as a well-known modern alternative, with the distinction of shipping both a CLI and a desktop GUI.

For a European SMB the appeal is real control: encryption happens on your machine with a password Kopia never transmits, so your storage provider only ever sees ciphertext. The catch is that Kopia is a tool, not a service. Nobody is on call for you, there is no admin console for a fleet, and if you lose the repository password the data is gone, by design.

## Best For

Technically capable small teams that want end-to-end-encrypted backups to infrastructure they already control or can rent cheaply, without paying per device or trusting a backup SaaS with their files. Kopia fits well when you have a homelab, a few servers, or a handful of laptops and want one tool that backs all of them to the same deduplicated repository in object storage. Content-addressable storage means duplicate files across machines are stored once, which keeps cloud-storage bills down.

Pricing signal: Kopia is free under Apache-2.0 with no per-device or per-seat fee, no open-core split, and no paid tier; the GUI, the multi-client server mode, and every encryption feature are all in the one distribution. Your real cost is the storage backend (for example, Backblaze B2 or an S3 bucket) plus the admin time to run, monitor, and test it. Budget the operations, not the licence.

## Avoid If

Teams that want a managed backup product with a vendor console, a support SLA, SSO, and a central audit trail across the estate. Kopia's server mode coordinates multiple clients and enforces per-user access, but it is not an enterprise platform: there is no native single sign-on, no role-based admin UI, and no cross-fleet audit log. If backup is something you need to be someone else's job, a managed service is the safer call.

Setup burden is medium and ongoing. Standing up a repository and a schedule is quick; the discipline is in retention policy, repository maintenance, monitoring that snapshots actually ran, and periodically restoring to a clean machine. Lock-in is low in the sense that restores return your own files in their original formats, but the repository format and password are required to read anything, so a mishandled or lost password is a total-loss event with no vendor recovery path.

## Agent Fit

Delegatable actions: an agent can trigger and monitor snapshots through the CLI or the repository server's API, and report on backup status, last-successful-run times, and snapshot sizes across machines. It can also run integrity verification (`kopia snapshot verify`) on a schedule and flag any repository that has not produced a fresh snapshot, when its credentials and target repository are tightly scoped. These read-and-report-and-create-snapshot tasks are exactly the kind of toil worth handing off.

Human approval trigger: require a person before an agent deletes snapshots, expires or rewrites retention policy, or runs `kopia maintenance` / `kopia snapshot delete` operations that prune data. Those are the actions that can quietly destroy your recovery point. Pair this with Kopia's per-user ACLs: give an automation account APPEND permission (read and write, no delete) rather than FULL, so it physically cannot remove backups.

Audit and recovery: Kopia keeps snapshot manifests and policy history in the repository, and the server enforces READ/APPEND/FULL access per user, but there is no rich activity audit trail across a fleet. After a questionable run, list recent snapshots and policy changes, confirm a known-good snapshot still exists, and restore from it by mounting the snapshot or restoring individual files. Because deletion is what hurts, the recovery story is strongest when your automation account never had delete rights in the first place.

Agent readiness verdict: adequate for status, verification, and snapshot-creation automation; limited for anything destructive. The right pattern is an append-only automation identity plus human sign-off on deletion and retention changes.

## GDPR And Data Handling

- **Vendor jurisdiction:** Kopia is an independent, Apache-2.0 open-source project created in 2019 by Jarek Kowalski, with no incorporated vendor, managed service, or commercial support entity behind it. There is no processor to sign a contract with; the project operates no backup service.
- **EU data region:** entirely your choice. Kopia stores nothing of its own; snapshots live in the backend you point it at, so EU residency is an infrastructure decision (for example, an EU region of S3, Azure, or B2, or local/NAS storage). Client-side AES-256 or ChaCha20 encryption means the backend provider only ever holds ciphertext.
- **DPA:** none from the project, and none needed for the tool itself, because it processes no data on your behalf. You will need a DPA from whichever storage backend or managed host actually holds the encrypted blobs.
- **Subprocessor list:** not applicable to Kopia itself. Your subprocessors are your chosen storage provider and any host you run the server on; get their lists.
- **Most important diligence action:** decide and document where the storage backend physically sits, then store the repository password somewhere recoverable (a password manager or escrow) and test a real restore on a separate machine, because a lost password is unrecoverable and the project cannot help you.

This is not legal advice and does not certify GDPR compliance. Mandatory client-side encryption puts confidentiality in your hands, but it also makes your team solely responsible for key recovery, backend choice, retention, and restore testing.

## Alternatives

- [Duplicati](/tools/duplicati/) — another free, self-hosted, encrypted backup tool with a web UI and broad backend support; worth comparing if you want a browser-based admin experience over Kopia's CLI-first design.
- Restic — a CLI-first, encrypted, deduplicating backup tool with a similar model and a long track record; consider it if you prefer its ecosystem and do not need Kopia's bundled GUI or server mode.
- A managed backup SaaS — the better choice when admin capacity, a support SLA, SSO, and a central console matter more than running the tool yourself.
- See the [scoring methodology](/methodology/) behind these judgments.
