---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_borgbackup
layout: layouts/article.njk
eyebrow: Tool Profile
title: BorgBackup
summary: An open-source, BSD-licensed command-line backup tool with deduplication, compression, and client-side authenticated encryption, run on your own infrastructure or a managed host you choose.
best_for: Technical European teams that want encrypted, deduplicated, self-controlled backups and have someone to own keys, storage, and restore testing.
avoid_if: Teams that want a point-and-click, low-admin backup product with a vendor handling restores and recovery guarantees.
permalink: false
source_ids:
  - source_borgbackup_overview_2026_06
seo:
  primary_query: BorgBackup review
  secondary_queries:
    - BorgBackup self hosted backup
    - BorgBackup for small business
    - BorgBackup encryption and restore
  search_intent: comparison
  target_question: Is BorgBackup a good backup and resilience tool for European SMBs?
  direct_answer: >-
    BorgBackup is a strong fit for technical European SMBs that want encrypted,
    deduplicated backups they fully control: it is BSD-licensed, client-side
    encrypted, and restores to original files. The catch is that it is a
    command-line tool with no GUI, no vendor support by default, and no recovery
    guarantee, so someone must own keys, storage, and tested restores.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    BorgBackup is a free, BSD-licensed command-line backup tool with
    deduplication, compression, and client-side AES-256 encryption. It restores
    to original files and never locks data in a proprietary container, but it is
    CLI-only and volunteer-maintained, so you own keys, restore testing, and any
    managed-host or support contract.
  follow_up_questions:
    - What is BorgBackup best for?
    - Is BorgBackup encrypted, and how does restore work?
    - Can BorgBackup keep European SMB data in the EU?
    - What should a buyer verify before relying on BorgBackup?
---

## Short Answer

BorgBackup (Borg) is a free, open-source command-line backup tool that does three things well: it deduplicates data so repeated backups stay small, it compresses with your choice of algorithm, and it encrypts on the client with AES-256 before anything leaves the machine. It was forked from Attic in 2015, reached 1.0 in March 2016, and ships in Debian, Arch, and most Linux distributions, so it has a long, boring track record, which is exactly what you want in backup software. For a European SMB, the appeal is real data ownership: no vendor account, no telemetry, and backups that restore to plain files.

The catch is that Borg is a tool, not a product. There is no GUI, no dashboard, and no support line unless you buy one. It is BSD-licensed and maintained by volunteers funded through donations. Someone on your team has to own the passphrase, the storage, the scheduling, and the restore tests, or you have a backup you cannot rely on when it matters.

## Best For

Technical teams that want encrypted, deduplicated backups under their own control and have at least one person comfortable on the command line. Borg backs up Linux, macOS, and BSD systems, pushes to remote storage over SSH, and lets you mount any archive read-only via FUSE to browse or pull individual files. The deduplication is the standout: daily full backups cost roughly the space of the changes, so retention is cheap.

Pricing signal: the software itself is free under the BSD 3-clause licence. Your real cost is storage and operations. If you do not want to run your own server, the most common managed target is BorgBase (operated by Peakford Ltd, Malta), which starts with 10 GB and 2 repositories free forever, then about $24 per year for 250 GB, with per-repository choice of an EU or US data region. That keeps the EU-residency option concrete without you running hardware.

## Avoid If

Teams that want a packaged backup appliance with a console, automatic alerting, and a vendor who owns recovery. Borg gives you primitives, not a managed service. If nobody is clearly accountable for the encryption passphrase, scheduled jobs, off-site copies, and regular restore drills, unmanaged Borg can be more dangerous than a governed SaaS backup, because a lost passphrase means lost data with no recovery path.

Setup burden is medium and ongoing. You will script the backup (often via a wrapper like Borgmatic), schedule it, monitor exit codes, and test restores on a calendar. Lock-in is low on the way out: `borg extract` restores original files and `borg export-tar` flattens an archive to a standard tar. But the repository format is Borg-specific, so you need the Borg client to read an existing repository, and migrating to a different backup system means re-backing-up from source, not converting in place.

## Agent Fit

Delegatable actions: an agent can run the read-only reporting surface, calling `borg list`, `borg info`, and `borg check`, then parsing the `--log-json` output to summarize the last backup per host, flag jobs that did not run, and surface repositories that are growing abnormally or failing integrity checks. It can also drive scheduled, idempotent backup runs against pre-configured repositories where the passphrase comes from a managed secret, not from the agent.

Human approval trigger: require a person before any destructive operation, specifically `borg delete`, `borg prune`, or changing the retention policy, and before `borg compact` reclaims space. Run production repositories in append-only mode so an agent (or a compromised client) cannot rewrite or erase existing archives without an out-of-band approval.

Audit and recovery: Borg writes structured logs and modern exit codes you can capture per run, and `borg check` verifies repository and archive integrity. After a questionable run, inspect the job logs, run an integrity check, list the archives to confirm nothing was pruned, and do a test restore via `borg extract` into a scratch directory before trusting it. Append-only mode plus an off-site copy is your real rollback path.

Agent readiness verdict: adequate for read-only monitoring and tightly scoped scheduled runs, limited for autonomous management. Borg has no API, no webhooks, and no permission system of its own; control comes from the shell, secret management, append-only repositories, and the host's access model, not from the tool.

## GDPR And Data Handling

- **Vendor jurisdiction:** BorgBackup is an independent, volunteer-led open-source project with no single legal entity, funded through Open Collective and Liberapay. There is no vendor to contract with for the software itself; assess any managed host or support provider as a separate entity.
- **EU data region:** entirely your choice. Self-hosted, the repository sits wherever you place it; on the common managed host BorgBase, you select an EU or US region per repository, so EU residency is a configuration decision, not a vendor default.
- **DPA:** not applicable to pure self-hosting, where you are the processor. Request one from any managed host or support vendor before storing personal data; BorgBase signs a full DPA on request and applies GDPR principles to all customers.
- **Subprocessor list:** none for the software itself. BorgBase publishes its processors (Hetzner Online GmbH, netcup GmbH, EndOffice LLC, plus email, CDN, DNS, and payment providers); ask any other storage host or support provider for their current lists.
- **Most important diligence action:** prove your recovery works. Back up the encryption passphrase in a separate, secure location, confirm where the repository physically sits, and run a real `borg extract` restore on a schedule, because client-side encryption means a lost key is unrecoverable data loss.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for keys, off-site copies, integrity checks, and restore testing.

## Alternatives

- [Restic](/tools/restic/) — a similar Go-based, deduplicating, encrypted backup tool with first-class support for many cloud object stores; consider it if you back up primarily to S3-compatible storage and prefer a single static binary.
- [Duplicati](/tools/duplicati/) — if you specifically want a graphical, web-based backup console and built-in scheduling rather than a command-line tool, at the cost of Borg's maturity and deduplication efficiency.
- Managed SaaS backup if admin capacity is the real bottleneck and you want a vendor to own recovery guarantees, accepting less control over residency and cost.
- See the [scoring methodology](/methodology/) behind these judgments.
