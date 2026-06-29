---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_opentofu
layout: layouts/article.njk
eyebrow: Tool Profile
title: OpenTofu
summary: The Linux Foundation's open-source, MPL-licensed fork of Terraform for infrastructure as code, governed by a multi-vendor steering committee and free to run anywhere you keep your state.
best_for: European SMBs and platform teams that already write infrastructure as code and want a community-governed, license-stable alternative to Terraform without changing their HCL.
avoid_if: Teams with no infrastructure-as-code practice, or that want a turnkey hosted control plane rather than a CLI they operate themselves.
permalink: false
source_ids:
  - source_opentofu_overview_2026_06
seo:
  primary_query: OpenTofu review
  secondary_queries:
    - OpenTofu vs Terraform
    - OpenTofu open source infrastructure as code
    - OpenTofu for small business
  search_intent: comparison
  target_question: Is OpenTofu a good infrastructure-as-code tool for European SMBs?
  direct_answer: >-
    OpenTofu is a strong choice for European SMBs that already use infrastructure
    as code and want to escape Terraform's BSL license without rewriting their
    HCL. It is a free, MPL-2.0, Linux Foundation project that is a drop-in
    replacement for Terraform 1.5.x. The real catch is that it is a CLI you
    operate, not a managed platform: governance lives in your state backend,
    CI pipeline, and review discipline, not in OpenTofu itself.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    OpenTofu is the Linux Foundation's MPL-2.0 fork of Terraform, free and
    open source, a drop-in replacement for Terraform 1.5.x, with native state
    encryption since 1.7. It removes single-vendor license risk, but it is a
    CLI: residency, backups, and approval gates are your responsibility.
  follow_up_questions:
    - Is OpenTofu free, and how is it different from Terraform?
    - Can OpenTofu keep infrastructure data in the EU?
    - What can an agent safely do with OpenTofu?
    - What should European SMBs verify before adopting OpenTofu?
---

## Short Answer

OpenTofu is an open-source, MPL-2.0-licensed fork of Terraform, hosted by the Linux Foundation under a multi-vendor technical steering committee (Gruntwork, Spacelift, Harness, env0, Scalr). It exists because HashiCorp relicensed Terraform under the Business Source License in August 2023; the community forked the last MPL version, joined the Linux Foundation in September 2023, and shipped a generally available 1.0 on 10 January 2024. By mid-2026 it carries roughly 29,000 GitHub stars and a registry of 3,900+ providers and 23,600+ modules.

For a European SMB, the appeal is simple: a license-stable, community-governed infrastructure-as-code engine that is a drop-in replacement for Terraform 1.5.x, so existing HCL configurations migrate with little or no change. The catch is that OpenTofu is a command-line tool, not a hosted platform. It provisions your cloud resources and writes a state file, but it gives you no dashboard, no user directory, and no built-in approval workflow. Everything that makes infrastructure changes safe lives in the surrounding stack you assemble.

## Best For

Teams that already practise infrastructure as code, or are ready to start, and want a provisioning engine they can trust not to be relicensed out from under them. OpenTofu fits well when you can pin versions, keep configuration in Git, and store state in a backend you control (a local file, S3, GCS, or an HTTP backend). It diverged from Terraform in useful ways too: native state encryption arrived in 1.7 and provider-defined functions in 1.8, neither of which Terraform shipped first.

Pricing signal: the OpenTofu CLI is free and open source under MPL-2.0, with no commercial tier and no per-seat cost — the Linux Foundation does not sell it. Your real spend is the infrastructure it provisions, the state backend, and any third-party control plane (Spacelift, env0, Scalr, Terragrunt) you add for collaboration. Treat "free" as license-free, not operations-free.

## Avoid If

Teams with no infrastructure-as-code discipline who want to click resources together in a console, or teams that specifically want a managed control plane with built-in run history, policy enforcement, and role-based access out of the box. OpenTofu gives you none of that natively; you either build it in CI or buy a platform on top.

Setup burden is moderate and ongoing. You own version pinning, provider upgrades, state locking, backup of the state file, and the review process around `tofu apply`. Lock-in is genuinely low — HCL and JSON state are open, documented formats and remain broadly Terraform-compatible — but a careless migration between OpenTofu and Terraform, or between state backends, can still corrupt state if you skip the locking and backup steps. The portability is real; the discipline is not optional.

## Agent Fit

Delegatable actions: an agent can run `tofu plan` and produce a human-readable summary of proposed infrastructure drift or changes for review, and it can scaffold or update HCL modules and provider blocks from approved specifications. The official OpenTofu MCP server lets an assistant search the registry for the right provider, module, or resource argument while it drafts, which keeps generated configuration grounded in real schemas rather than invented attributes.

Human approval trigger: require a person to approve before any `tofu apply` against a production state, before destroying resources, and before changing provider credentials or the state backend. Plan output is safe to automate; apply is not — an unattended apply can delete a database or rewrite networking with no undo.

Audit and recovery: OpenTofu does not keep its own audit log. Your trail is the Git history of the configuration, the CI run logs, and state-file versioning in the backend (S3 versioning, for example). After a bad run, read the plan and apply logs, restore the prior state-file version, and re-run plan to confirm the delta before touching apply again. Because state encryption (1.7+) protects the file at rest but not from whoever runs the CLI, scope agent credentials tightly and prefer a sandboxed workspace or non-production state for early automation.

Agent readiness verdict: adequate. OpenTofu is one of the more agent-legible tools in this category — structured config, deterministic plans, a sandbox-able workflow, and an official MCP server — but it has no native permission model or audit log, so safe delegation depends on the CI pipeline, state backend, and approval gates you build around it.

## GDPR And Data Handling

- **Vendor jurisdiction:** OpenTofu is a project of The Linux Foundation, a US 501(c)(6) non-profit incorporated in Oregon and headquartered in San Francisco, California. There is no commercial OpenTofu vendor; the software is something you run, not a service you buy.
- **EU data region:** determined entirely by you. OpenTofu stores nothing in a project-run cloud — residency depends on where your state backend lives and which cloud providers your configuration targets. Keep state in an EU region and provision EU resources and the workload stays in the EU.
- **DPA:** not applicable to the OpenTofu project itself (it is not your processor). The website privacy policy names Cloudflare as a service provider but offers no DPA. Get a DPA from your state-backend host, your cloud provider, and any managed control plane you add.
- **Subprocessor list:** none published for the project. The privacy policy covers only opentofu.org and the registry, and states it collects minimal website telemetry. Build your subprocessor inventory from the cloud and platform vendors you actually deploy on.
- **Most important diligence action:** confirm where your state file is stored (and that it is encrypted, versioned, and access-controlled), because the state file can contain secrets and resource metadata in plain JSON. State residency and protection, not the CLI, are your real GDPR exposure.

This is not legal advice and does not certify GDPR compliance. The license removes single-vendor risk; it does not remove your responsibility for residency, backups, and access reviews.

## Alternatives

- [Ansible](/tools/ansible/) — agentless configuration management and orchestration if your need is configuring servers and applications rather than provisioning cloud resources declaratively.
- [Kubernetes](/tools/kubernetes/) — the destination for many OpenTofu deployments; reach for it when your problem is running and scaling containers, not provisioning the cloud account underneath them.
- Terraform — the upstream OpenTofu forked from; worth comparing if you depend on HashiCorp Cloud Platform features or are content with the BSL license terms.
- See the [scoring methodology](/methodology/) behind these judgments.
