---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_duplicati
layout: layouts/article.njk
eyebrow: Tool Profile
title: Duplicati
summary: A free, open-source backup client that stores AES-256 encrypted, incremental backups on storage you choose (S3, B2, SFTP, your own NAS), with an optional paid cloud for monitoring fleets of machines.
best_for: Small European teams that want self-managed, encrypted backups to a storage destination they control, and have someone to own restore testing.
avoid_if: Teams that need fully managed, hands-off enterprise recovery with a vendor on the hook for restores.
permalink: false
source_ids:
  - source_duplicati_overview_2026_06
seo:
  primary_query: Duplicati review
  secondary_queries:
    - Duplicati open source backup review
    - Duplicati for small business
    - Duplicati self hosted backup
  search_intent: comparison
  target_question: Is Duplicati a good backup and resilience tool for European SMBs?
  direct_answer: >-
    Duplicati is worth shortlisting for European SMBs that want free, open-source, AES-256 encrypted backups to a storage destination they fully control, such as an EU S3 bucket or their own NAS. It fits teams with someone to own restore testing and key custody. It is a weaker fit if you need managed, hands-off recovery. The real catch is that backups are only as good as the restores you actually test.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Duplicati is a free, MIT-licensed open-source backup client that encrypts data with AES-256 before sending it to a destination you choose (S3, B2, SFTP, local NAS), so EU data residency is fully controllable. The optional paid Portal monitors fleets of machines. It suits self-managing European SMBs that will test restores; it does not replace a managed recovery service.
  follow_up_questions:
    - What is Duplicati best for?
    - Is Duplicati free and open source?
    - Where does Duplicati store backup data?
    - What should European SMBs verify before relying on Duplicati?
---

## Short Answer

Duplicati is a free, open-source backup client that encrypts your files with AES-256 and uploads incremental, compressed backups to a storage destination you choose: Amazon S3, Backblaze B2, Azure, SFTP, WebDAV, or your own NAS. Created in 2008 by Kenneth Skovhede and relicensed to MIT in 2024 when Duplicati Inc. was formed, it has roughly 14,700 GitHub stars and a long track record for self-managed backups. For a European SMB, the appeal is real data ownership: you hold the encryption key and pick where the data lives, so EU residency is your decision, not a vendor's. The catch is the same one that applies to every self-managed backup tool: an untested backup is not a backup, and Duplicati hands you both the control and the responsibility for proving restores work.

## Best For

Small European teams that want encrypted, self-managed backups without surrendering data to a proprietary SaaS default. The client runs on Windows, macOS, Linux, and Docker, encrypts locally before upload, and lets you target an EU-region S3 bucket or your own hardware. Because the storage format uses standard AESCrypt and zip volumes, you can recover files even without a working Duplicati install, which is exactly the property you want from a backup tool.

Pricing signal: the backup client is free and open source under the MIT license, with no machine limit. The optional hosted monitoring service (branded Duplicati Console, formerly Portal) is free for up to 2 machines with the last 200 backups visible; Pro runs about $2-$2.50 per machine/month (up to 100 machines) and adds missed-backup alerts, remote management, AI backup analysis, and 3-year retention; Enterprise starts at $3 per machine/month with a 10-machine minimum and adds SSO with MFA and agent-based deployment. A separate Microsoft 365 / Google Workspace backup add-on runs about $0.50 per user/month. The free licence keeps software cost near zero, but the real spend is your destination storage plus the admin time to run and test it.

## Avoid If

Teams that need fully managed, hands-off enterprise recovery where a vendor carries the operational burden and an SLA. Duplicati gives you a tool, not a managed service: the free client comes with community support, and even paid Portal tiers monitor backups rather than guaranteeing your restores. Also avoid it where nobody is clearly accountable for upgrades, key custody, and scheduled restore tests, because an unmonitored self-managed backup can quietly fail and feel safe right up until you need it.

Setup burden is medium: installing the client and pointing it at a destination is quick, but designing retention, securing the encryption passphrase, and building a tested restore routine is real work. Lock-in is low. The documented, tool-independent storage format and the standalone recovery utility mean your data is not trapped, and backup configurations export as a portable encrypted file.

## Agent Fit

Delegatable actions: an agent can poll the Duplicati server REST API (`/api/v1/`) or parse `--send-http-url` job reports to summarise backup status across machines, flag failed or missed jobs, and open a ticket when a restore test has not run recently. It can also trigger a defined, pre-approved backup job on demand. Keep these read-and-report patterns scoped to named jobs and credentials.

Human approval trigger: require a person to sign off before deleting a backup set or destination, shrinking retention, or rotating the encryption passphrase. Those actions can silently destroy your recovery path, so they should never be an agent's call alone.

Audit and recovery: Duplicati logs each job result and can push structured results over HTTP to your monitoring; after a questionable run, review the job logs, the remote volume list on the destination, and the last successful restore test, then restore from a known-good backup before re-enabling automation. Because the format is recoverable with standalone tooling, you have a rollback path that does not depend on Duplicati's own state being intact.

Agent readiness verdict: adequate for monitoring, alerting, and triggering predefined jobs through the REST API and HTTP reporting; limited for destructive operations, which belong behind human approval. Treat the Console's AI backup analysis as a reporting aid, not as agent governance.

## GDPR And Data Handling

- **Vendor jurisdiction:** Duplicati Inc. is a Delaware-incorporated US company (established March 2024, San Francisco address, backed by Open Core Ventures); the open-source client is MIT-licensed. Treat the hosted Duplicati Console (formerly Portal) as a US vendor.
- **EU data region:** backup contents go wherever you point the destination, so you can keep them in an EU bucket or on your own hardware. The hosted Console stores monitoring metadata and its region is not publicly documented, so confirm it before sending fleet data there.
- **DPA:** no public Data Processing Agreement was found at review time. Self-hosting the client needs none, but request one from Duplicati Inc. before using the hosted Console, and from your storage provider for the backup destination itself.
- **Subprocessor list:** not published for the hosted Console. Ask for the current list before relying on the hosted service.
- **Most important diligence action:** decide your destination first. If residency matters, back up to an EU-region storage provider (with that provider's DPA) or your own infrastructure, hold the encryption key yourself, and skip or scope the US-hosted Portal accordingly.

This is not legal advice and does not certify GDPR compliance. Self-managing backups puts residency and key custody in your hands but also makes your team responsible for restore testing, retention, and access reviews.

## Alternatives

- [BorgBackup](/tools/borgbackup/) — a mature, deduplicating open-source backup tool if you prefer a battle-tested command-line workflow over Duplicati's GUI-plus-cloud model.
- [Restic](/tools/restic/) — a single-binary, snapshot-based backup tool with strong S3/B2 support if you want simple scripting and a large community.
- A managed backup SaaS — when admin capacity, not licence cost, is the real bottleneck and you want a vendor accountable for recovery.
- See the [scoring methodology](/methodology/) behind these judgments.
