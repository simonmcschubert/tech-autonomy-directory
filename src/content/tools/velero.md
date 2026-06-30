---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_velero
layout: layouts/article.njk
eyebrow: Tool Profile
title: Velero
summary: The de facto open-source tool for backing up, restoring, and migrating Kubernetes clusters (Apache-2.0, now a CNCF Sandbox project). It only matters if you run Kubernetes, and its data residency and encryption posture depend on the object-storage bucket you point it at, not on Velero itself.
best_for: European SMBs already running Kubernetes that need cluster and persistent-volume backup, restore, and cross-cluster migration, with someone who owns RBAC, bucket security, and restore testing.
avoid_if: Teams not running Kubernetes, or teams that will deploy Velero with default cluster-admin RBAC and the default shared encryption key and never test a restore.
permalink: false
source_ids:
  - source_velero_overview_2026_06
seo:
  primary_query: Velero review
  secondary_queries:
    - Velero Kubernetes backup review
    - Velero self hosted GDPR
    - Velero backup EU region
  search_intent: comparison
  target_question: Is Velero a good backup and resilience tool for European SMBs?
  direct_answer: >-
    Velero is the de facto open-source tool for backing up, restoring, and migrating Kubernetes clusters, Apache-2.0 licensed and now a CNCF Sandbox project with around 10,100 GitHub stars. It fits European SMBs that already run Kubernetes and can own RBAC and restore testing. The real catch: residency and encryption depend on the object-storage bucket you choose, and the default install uses cluster-admin and a shared encryption key.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Velero is the dominant open-source (Apache-2.0) tool for Kubernetes backup, restore, and migration, originated at Heptio in 2017, sponsored by Broadcom, and donated to the CNCF as a Sandbox project in 2026. It is a strong fit for European SMBs already running Kubernetes, but it is infrastructure you operate: EU residency and encryption depend entirely on the object-storage bucket you point it at, and the default install runs as cluster-admin with a shared backup encryption key.
  follow_up_questions:
    - What is Velero best for?
    - How do you keep Velero backups in the EU?
    - Is Velero's default configuration safe for personal data?
    - What should European SMBs verify before relying on Velero?
---

## Short Answer

Velero is the open-source tool that backs up, restores, and migrates Kubernetes cluster resources and their persistent volumes. It was created at Heptio in 2017 (as Ark), carried forward through VMware and now Broadcom, and donated to the Cloud Native Computing Foundation as a Sandbox project at KubeCon Europe 2026. It is Apache-2.0 licensed, carries roughly 10,100 GitHub stars on velero-io/velero, is maintained by Broadcom, Red Hat, and Microsoft, and is the documented backup path for VMware Tanzu. For a European SMB, this is the default answer to "how do we back up our cluster."

The catch is that Velero is infrastructure you run, not a product you buy, and two of its defaults are easy to get wrong. The standard install runs with a cluster-admin RBAC role, and the file-system backup path has historically used a single shared encryption key for every backup repository, meaning anyone with read access to the bucket can decrypt your data. Velero is only as sovereign and secure as the object-storage bucket you point it at and the access controls you put around it.

## Best For

European SMBs that already operate Kubernetes, self-managed or managed, and need to back up cluster state and persistent-volume data, restore after a bad deploy or data loss, or migrate workloads between clusters and providers. Velero earns its place when you have stateful workloads worth protecting and at least one person who treats backups, RBAC, and restore tests as a real responsibility. Its migration-first design also makes it the practical tool for moving off a US hyperscaler onto an EU provider without rebuilding by hand.

Pricing signal: the software is free (Apache-2.0), with no license fee or paid tier from the project. Your real costs are object storage (typically a few euros per month for a small EU S3-compatible bucket on Hetzner, Scaleway, or OVHcloud, plus egress on restore) and staff time to install, schedule, secure, and test it. There is no vendor invoice; the line item is operations.

## Avoid If

Teams not running Kubernetes. Velero has no value outside a cluster, it is not a general file or database backup tool. Also avoid relying on it if you will accept the defaults and walk away: a Velero install left at cluster-admin RBAC, with the shared default encryption key and no tested restore, is a false sense of safety, not a backup strategy.

Setup burden is medium for anyone already comfortable with Kubernetes, low if you use a provider's one-click add-on, higher if you need CSI snapshots, restic/kopia file-system backups, and locked-down RBAC. Lock-in is low by design: backups land in standard S3-compatible storage and Velero exists to move workloads between clusters. The real fragility is restore fidelity for stateful apps, which is why a backup that has never been restored should not be counted as a backup.

## Agent Fit

Delegatable actions: an agent can read Velero's Backup, Restore, and Schedule custom resources through the Kubernetes API (or `velero backup get` / `velero schedule get`) to report backup status, flag failed or partial backups, and surface schedules that have not run, and it can open a GitOps pull request proposing a new backup Schedule CRD (namespaces, TTL, cron) for review. Scope it to read-only API access plus a Git remote, never direct write to the backup-storage credentials.

Human approval trigger: require a person to approve before any restore into a live namespace, any change to retention/TTL or backup-storage location, and any deletion of backups or backup repositories. A restore can overwrite running state and a deletion can quietly destroy your recovery point, so these must be gated in the pipeline, not left to the agent.

Audit and recovery: Velero records backup and restore outcomes in its CRDs and logs (`velero backup describe`, `velero restore logs`), and RBAC can scope a service account well below the default cluster-admin. After a bad agent-driven change, read the restore logs and CRD status to see exactly what was applied, restore from a known-good tested backup, and tighten the service account before re-enabling automation. Recovery is only as good as the last restore you actually tested.

Agent readiness verdict: adequate. The structured CRD/API surface, CLI, and RBAC give an agent a clean, governable read-and-propose surface, but the destructive actions (restore, delete, retention) and the credential-heavy storage configuration mean an agent should observe and draft, not execute, without a human gate.

## GDPR And Data Handling

- **Vendor jurisdiction:** Velero is an Apache-2.0 open-source project, originated at Heptio (US, 2017), sponsored and maintained by Broadcom (US) with Red Hat and Microsoft, and donated to the CNCF (a US-based Linux Foundation entity) as a Sandbox project in 2026. No company sells Velero itself; the legal entity that matters is your object-storage and support provider.
- **EU data region:** entirely your choice and your responsibility. Velero writes backups to whatever S3-compatible bucket you configure, point it at an EU-region or EU-headquartered bucket (Hetzner, Scaleway, OVHcloud, or an EU AWS/GCP region) to keep backups in the EU; a US bucket carries CLOUD Act exposure even in an EU region.
- **DPA:** not applicable to the project itself. Required from your object-storage provider and any managed-Kubernetes or support vendor that touches the data; get it in writing for that provider specifically.
- **Subprocessor list:** not applicable to Velero; obtain it from your chosen storage and hosting providers.
- **Most important diligence action:** secure the backup, not just the cluster. Enable server-side encryption on the bucket, lock down read access to the bucket and credentials, move off the default shared file-system encryption key, and confirm the bucket region and provider DPA, because a backup of personal data is itself personal data sitting in object storage.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Velero gives you control over where backups live, but your team owns bucket security, RBAC, encryption choices, and tested recovery.

## Alternatives

- [Kubernetes](/tools/kubernetes/) — Velero only exists to protect Kubernetes; if you are still deciding whether to run Kubernetes at all, start there, since etcd snapshots cover control-plane state but not application data the way Velero does.
- Restic or Kopia directly — the file-system backup engines Velero wraps; reasonable if you need backups outside Kubernetes and do not want the cluster-native CRD model.
- A managed-Kubernetes provider's built-in backup add-on (often Velero under the hood, operated for you) — sensible when you want EU-region backups without owning the install, schedules, and RBAC yourself.
- See the [scoring methodology](/methodology/) behind these judgments.
