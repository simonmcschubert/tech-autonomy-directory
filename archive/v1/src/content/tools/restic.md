---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_restic
layout: layouts/article.njk
eyebrow: Tool Profile
title: Restic
summary: A free, BSD-licensed command-line backup program that encrypts client-side, deduplicates, and writes to local disk, SFTP, or any S3-compatible object store, with no vendor cloud of its own.
best_for: Technical European teams that want client-side-encrypted, scriptable backups they fully control, pointed at storage they choose.
avoid_if: Teams that want a managed backup console with support SLAs and a point-and-click restore for non-technical staff.
permalink: false
source_ids:
  - source_restic_overview_2026_06
seo:
  primary_query: Restic review
  secondary_queries:
    - Restic backup self hosted
    - Restic encrypted backup for small business
    - Restic vs managed backup
  search_intent: comparison
  target_question: Is Restic a good backup and resilience tool for European SMBs?
  direct_answer: >-
    Restic is a strong fit for technical European SMBs that want free,
    client-side-encrypted, scriptable backups they fully own. It writes to
    storage you choose, so EU residency is your infrastructure decision. The
    real catch is that it is a command-line tool with no managed console,
    support SLA, or vendor backstop, so someone must own scheduling, monitoring,
    and tested restores.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Restic is a free, BSD-2-Clause command-line backup program that encrypts
    data with AES-256 before it leaves the machine, deduplicates, and stores it
    in an open, portable repository on local disk, SFTP, a REST server, or any
    S3-compatible backend. Control and EU residency are excellent because you
    own the storage; the trade-off is that there is no managed console or
    support SLA and no native API or webhooks.
  follow_up_questions:
    - What is Restic best for?
    - Is Restic free and open source?
    - Where does Restic store backups, and can data stay in the EU?
    - What should an agent be allowed to do with Restic?
---

## Short Answer

Restic is a single-binary, command-line backup program that encrypts your data with AES-256 before it leaves the machine, deduplicates it at the block level, and stores it in an open, documented repository format. That repository can live on local disk, SFTP, a self-hosted REST server, or any S3-compatible object store (Backblaze B2, Wasabi, MinIO, AWS, Azure Blob, Google Cloud Storage, OpenStack Swift, or anything reachable via rclone). It is free and BSD-2-Clause licensed, first released in 2015, with around 34.7k GitHub stars and a long maintenance track record under Alexander Neumann and a worldwide contributor community.

For a European SMB, the appeal is real ownership: client-side encryption means the storage provider never sees plaintext, and the repository is portable across operating systems. The catch is that restic is a tool, not a product. There is no managed console, no support SLA, no built-in scheduler, and no vendor to call. Someone on your side owns cron jobs, monitoring, retention, and — the part teams skip — actually testing restores.

## Best For

Technical teams that want backups they fully control and can reason about: a Linux server fleet, a self-hosted application stack, developer workstations, or any workload where you are comfortable wiring up the backup job yourself and pointing it at storage you trust. Restic shines when you want client-side encryption so that even an untrusted or cheap object store (B2, Wasabi) only ever holds ciphertext, and when you want one tool that behaves identically across Linux, macOS, Windows, and the BSDs.

Pricing signal: restic itself is free and open source, with no paid tier and no commercial license — the only costs are the object storage you choose (Backblaze B2 sits around $6/TB/month, for example) plus your own admin time. The block-level deduplication keeps that storage bill lower than naive full backups, but budget for the operational time, not the software.

## Avoid If

Teams that want a managed backup console with a support contract, a polished restore UI for non-technical staff, and someone else accountable when a job silently stops. Restic gives you primitives, not a service. If nobody on the team is comfortable with the command line and cron — or willing to run an orchestrator like [Backrest](https://garethgeorge.github.io/backrest/) (a free web UI and scheduler built on restic, roughly 6.6k stars) — the gap will show up as untested, decaying backups.

Setup burden is medium and ongoing rather than one-time. Lock-in, by contrast, is genuinely low: the repository format is open, any restic build on any OS can read it, and `restic check` plus `restic restore` let you verify and reconstruct without the original machine. The one hard dependency is the repository password — lose it and the encrypted data is unrecoverable, so key custody is the migration and recovery risk, not the format.

## Agent Fit

Delegatable actions: an agent can run `restic backup` against tightly scoped, read-only source paths and parse the `--json` output of `restic snapshots` and `restic stats` to report backup health, snapshot age, and repository size into a dashboard or alert. It can also run `restic check` on a schedule to surface integrity problems. These are low-blast-radius because backing up and verifying never destroy data.

Human approval trigger: require a person before any destructive operation — `restic forget`/`prune` (which permanently removes snapshots), changing the retention policy, deleting or re-initialising a repository, or rotating the repository password. A misconfigured `forget --prune` can quietly erase recovery points, so that boundary is the whole game.

Audit and recovery: restic does not keep a vendor-side audit log, but the repository is self-describing — `restic snapshots` shows every backup with timestamp, host, and paths, and the storage backend's own access logs (for example S3/B2 request logs) record who wrote what. After a questionable agent run, list snapshots to confirm nothing was forgotten, run `restic check`, and restore a known-good snapshot to a scratch path to prove recoverability before trusting the chain again. Running the repository in append-only mode (via the REST server or B2 application keys without delete rights) removes the agent's ability to prune at all, which is the safest posture.

Agent readiness verdict: adequate for read and backup automation, limited for autonomous destructive maintenance. There is no native API, webhook, OAuth, or MCP surface — the integration point is the CLI and its JSON output — so treat restic as something an agent invokes through scripts under strict permissions, ideally against an append-only repository.

## GDPR And Data Handling

- **Vendor jurisdiction:** restic is an independent open-source project led from Germany with a worldwide contributor community; there is no commercial entity that sells, hosts, or processes your data. Your real data-processor question is about the storage backend and any managed host you contract, not about restic.
- **EU data region:** entirely your choice. Restic writes wherever you point it, and AES-256 client-side encryption means the backend only ever holds ciphertext. Pick an EU storage region (or EU-located self-hosted disk/SFTP) and residency is satisfied by your infrastructure decision.
- **DPA:** not applicable to restic itself, since there is no vendor as processor. Obtain a DPA from your storage provider (Backblaze, Wasabi, AWS, Azure, your managed host) if it holds personal data — even encrypted.
- **Subprocessor list:** not applicable to restic. Request the subprocessor list from whichever storage backend or host you use.
- **Most important diligence action:** confirm where your chosen storage backend physically stores data, secure custody and escrow of the repository password (lose it and the backup is unrecoverable), and prove an end-to-end restore before relying on it.

This is not legal advice and does not certify GDPR compliance. Self-hosting and client-side encryption put residency and access genuinely in your hands, but they also make your team responsible for scheduling, monitoring, retention, and restore testing.

## Alternatives

- [Duplicati](/tools/duplicati/) — if you want a built-in web UI and scheduler out of the box rather than wiring up restic plus cron or an orchestrator, at the cost of a different reliability track record.
- BorgBackup — a comparable open-source, deduplicating, encrypted backup tool with strong append-only support; often preferred for single-host SSH targets, though its repository model is less object-store-native than restic's.
- [Backrest](https://garethgeorge.github.io/backrest/) — not an alternative engine but a free web UI and orchestrator that sits on top of restic itself, if your objection is the command line rather than the tool.
- See the [scoring methodology](/methodology/) behind these judgments.
