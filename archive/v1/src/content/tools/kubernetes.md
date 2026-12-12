---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_kubernetes
layout: layouts/article.njk
eyebrow: Tool Profile
title: Kubernetes
summary: The de facto open-source container orchestration standard (Apache-2.0, CNCF-governed). Powerful and portable, but it only pays off for European SMBs that already have, or will hire, real platform-ops capacity.
best_for: Technical European SMBs running several containerized services that need declarative, portable infrastructure and have the ops capacity to own upgrades, RBAC, and recovery.
avoid_if: Small teams running one or two apps that just need hosting, not orchestration, and have no dedicated platform engineer.
permalink: false
source_ids:
  - source_kubernetes_overview_2026_06
seo:
  primary_query: Kubernetes review
  secondary_queries:
    - Kubernetes for small business
    - Kubernetes self hosted GDPR
    - managed Kubernetes Europe
  search_intent: comparison
  target_question: Is Kubernetes a good infrastructure hosting choice for European SMBs?
  direct_answer: >-
    Kubernetes is the de facto container orchestration standard, Apache-2.0 licensed and CNCF-governed, with 82% of container users running it in production. It fits European SMBs that run several services and have platform-ops capacity. The real catch is operational cost: the software is free, but running it safely demands upgrades, RBAC, backups, and restore testing that a small team often cannot sustain.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Kubernetes is the dominant open-source (Apache-2.0, CNCF) container orchestrator, run in production by 82% of container users. It is a strong fit for technical European SMBs with platform-ops capacity, portable via declarative manifests, but it adds heavy operational overhead and the GDPR posture depends entirely on which provider you run it on.
  follow_up_questions:
    - What is Kubernetes best for?
    - Is Kubernetes overkill for a small business?
    - How do you keep Kubernetes data in the EU?
    - What should European SMBs verify before running Kubernetes in production?
---

## Short Answer

Kubernetes is the open-source platform that schedules, scales, and restarts containerized applications across a cluster of machines. Created at Google in 2014 and now governed by the Cloud Native Computing Foundation under the Linux Foundation, it is Apache-2.0 licensed and has become the default: the 2025 CNCF survey reports 82% of container users run it in production, and the main repository carries around 124,000 GitHub stars. For a European SMB, the appeal is real control and portability, declarative manifests that move between any conformant cluster and no platform-layer vendor lock-in. The catch is equally real: Kubernetes is free to license but expensive to operate. It is a platform you run, not a product you use, and a small team without platform-ops capacity will spend more on upgrades, security, and recovery than the orchestration is worth.

## Best For

Technical European SMBs running several containerized services, microservices, internal tools, batch jobs, that have outgrown a single server or a basic PaaS and need consistent deployment, scaling, and failover. Kubernetes earns its complexity when you have enough moving parts that manual hosting becomes the bottleneck, and when at least one person owns the platform as a real responsibility. It is also a strong fit for teams that want EU data residency they control: a self-managed cluster on an EU provider keeps both control plane and workloads inside infrastructure you choose.

Pricing signal: the software is free (Apache-2.0). Cost shows up in operations and hosting. Managed control planes run about $0.10 per hour (roughly $72 per month) on AWS EKS and Google GKE, while Azure AKS offers a free control plane; you pay separately for the worker nodes either way. In Europe, Scaleway's managed Kapsule runs roughly EUR 150-180 per month for a three-node cluster. The honest line item is staff time, not the bill from the cloud.

## Avoid If

Small teams that need simple hosting rather than orchestration, one or two apps, a predictable load, and no platform engineer. Reaching for Kubernetes here means taking on a control plane, RBAC, networking, and upgrade cadence to solve a problem a managed PaaS or a couple of VMs would solve with far less surface. Also avoid it when nobody is clearly accountable for security patching, access reviews, and restore testing; an unmaintained cluster is more dangerous than a boring managed host.

Setup and operating burden is high. Lock-in at the platform layer is low because manifests are portable YAML, but lock-in creeps back in through cloud-specific objects: load balancers, storage classes, and IAM bindings do not migrate cleanly, and persistent-volume data needs its own migration plan. Plan for the cluster you can maintain, not the one you can stand up.

## Agent Fit

Delegatable actions: an agent can read cluster state through the Kubernetes API to diagnose a failing workload and summarize drift between declared manifests and running state, and it can open a GitOps pull request proposing a manifest change (replica count, image tag, resource limits) for review. Scope it to read-only API access plus a Git remote, not direct cluster write.

Human approval trigger: require a person to approve before any change is applied to production, merging the GitOps PR, running `kubectl apply` against prod, deleting resources, or touching RBAC and secrets. The Kubernetes API will execute exactly what it is told, so the gate must live in your pipeline, not in the agent's good judgment.

Audit and recovery: Kubernetes has first-class API audit logging (who called what, when), RBAC for least-privilege service accounts, and namespaces or a separate cluster as a real sandbox. After a bad agent run, read the audit log to find the changed objects, reconcile from your Git source of truth, and restore cluster state from an etcd snapshot or Velero backup; persistent data restores separately. Recovery is only as good as the backups you have actually tested.

Agent readiness verdict: adequate to strong, but only behind a GitOps pipeline with explicit approval gates. The structured API, RBAC, audit logs, sandboxable namespaces, and emerging Kubernetes MCP servers give an agent a clean, governable surface, more than most tools in this category, provided you never hand it standing write access to production.

## GDPR And Data Handling

- **Vendor jurisdiction:** Kubernetes is an Apache-2.0 open-source project governed by the CNCF, a subsidiary of the US-based Linux Foundation. There is no single commercial vendor; the relevant legal entity is whichever managed provider, distribution, or support vendor you actually buy.
- **EU data region:** entirely your choice. A self-managed cluster on an EU provider (Hetzner in DE/FI, Scaleway in FR/NL/PL, OVHcloud) keeps data in the EU; managed Kubernetes on a US hyperscaler carries CLOUD Act exposure even in an EU region.
- **DPA:** not applicable to the project itself. Required from any managed provider, host, or support vendor that processes your data; get it in writing for that vendor specifically.
- **Subprocessor list:** not applicable to the project; obtain it from your chosen host or managed-service provider.
- **Most important diligence action:** decide where the cluster runs before anything else. If residency matters, self-manage on an EU-headquartered provider and get that provider's DPA and subprocessor list; the Kubernetes license tells you nothing about where your data sits.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for patching, backups, RBAC, and tested recovery.

## Alternatives

- [k3s](/tools/k3s/) — a lightweight, conformant Kubernetes distribution if you want the same API with far less operational weight for small or edge clusters.
- [Dokku](/tools/dokku/) — a self-hosted, Heroku-style PaaS if you have one or a few apps and want simple git-push deploys without orchestration overhead.
- Managed Kubernetes on an EU provider (Scaleway Kapsule, OVHcloud) — the same Kubernetes API with the control plane operated for you, when EU residency matters more than running the platform yourself.
- See the [scoring methodology](/methodology/) behind these judgments.
