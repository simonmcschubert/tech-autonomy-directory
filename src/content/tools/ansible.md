---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_ansible
layout: layouts/article.njk
eyebrow: Tool Profile
title: Ansible
summary: An agentless, open-source IT automation and configuration-management tool that runs from a control node you own, stewarded by Red Hat, with a paid Automation Platform for teams that need a controller, RBAC, and support.
best_for: Technical European SMB teams that want repeatable, version-controlled server setup, patching, and recovery without running agents on every host.
avoid_if: Teams without anyone who can own infrastructure-as-code, secrets, and restore testing, or who want a click-to-run managed automation product out of the box.
permalink: false
source_ids:
  - source_ansible_overview_2026_06
seo:
  primary_query: Ansible review
  secondary_queries:
    - Ansible open source review
    - Ansible for small business
    - Ansible self hosted automation
  search_intent: comparison
  target_question: Is Ansible a good infrastructure automation tool for European SMBs?
  direct_answer: >-
    Ansible is a strong fit for technical European SMBs that want repeatable,
    version-controlled server provisioning, patching, and recovery. The
    open-source engine is free, agentless, and stateless, so the GDPR surface of
    the tool itself is small. The real cost is operational: someone must own the
    playbooks, secrets, and restore tests, and the paid Automation Platform is
    quote-only.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Ansible is an agentless, GPL-3.0 open-source automation tool that runs
    playbooks over SSH from a control node you own. The engine is free and stores
    nothing centrally, so portability and residency are your infrastructure
    choices. Red Hat sells a supported Automation Platform with a controller and
    RBAC, priced per managed node by quote.
  follow_up_questions:
    - What is Ansible best for?
    - Is Ansible free and open source?
    - How much does Red Hat Ansible Automation Platform cost?
    - What should European SMBs verify before delegating Ansible to an agent?
---

## Short Answer

Ansible is an agentless IT automation tool: you write tasks as plain-text YAML playbooks, and it runs them over SSH (or WinRM) against your servers from a control node you control. First released in 2012 and acquired by Red Hat in 2015 (now part of IBM), the core engine is licensed GPL-3.0, free, and one of the de facto standards for configuration management, with roughly 69,000 GitHub stars. For a European SMB, the appeal is real control with almost no footprint: nothing runs without your control node, and the engine holds no central database of your infrastructure.

The catch is that Ansible is a tool for people who can operate infrastructure as code. It rewards teams that version their playbooks in Git, manage secrets properly, and test restores. The free engine has no web UI, no role-based access, and no audit trail; you get those from the commercial Red Hat Ansible Automation Platform, which is sold per managed node by quote and is a different cost and operating model entirely.

## Best For

Technical European teams that want repeatable, auditable server setup, patching, and disaster recovery without installing an agent on every host. Because playbooks are plain text in Git, your entire automation surface is reviewable, diff-able, and portable. That makes Ansible a strong fit for the team that already self-hosts (for example, running [Nextcloud](/tools/nextcloud/) or [Collabora Online](/tools/collabora-online/) on their own infrastructure) and wants to make that infrastructure reproducible rather than hand-built.

Pricing signal: the open-source Ansible engine is free under GPL-3.0, and the upstream AWX project (the controller's web UI and API) is free under Apache-2.0. Red Hat Ansible Automation Platform is the supported commercial product, priced per managed node on an annual subscription with Standard (business-hours) and Premium (24x7) support tiers. Red Hat does not publish list prices, so expect a sales quote; for reference, resellers list the Standard 100-node subscription (part MCT3691) at roughly $13,000 per year, about EUR 11,500 ex VAT, or on the order of $130 per node per year before any volume discount, with Premium 24x7 support costing more. Treat that as a starting point to confirm, not a fixed number.

## Avoid If

Teams without anyone who can clearly own infrastructure-as-code: writing playbooks, managing SSH keys and secrets (Ansible Vault or an external secrets manager), and actually testing that a recovery playbook restores a working system. Ansible makes powerful changes easy, which means an untested playbook can break many machines at once just as easily as it fixes them.

Setup burden is medium for the engine (install on one control node, configure SSH access and inventory) and meaningfully higher if you stand up the AWX or Automation Platform controller, which adds a database, RBAC, and its own upgrade and backup obligations. Lock-in is low on the automation code itself, since playbooks are open YAML you keep in your own repository, but a heavy investment in Red Hat-specific certified collections, Execution Environments, and the Automation Platform controller is stickier than the engine alone.

## Agent Fit

Delegatable actions: an agent can draft and propose Ansible playbooks or role changes from an approved change request, and run read-only or check-mode operations (`ansible-playbook --check --diff`, ad-hoc fact gathering, drift reports) to show what *would* change before anything is applied. Both keep the agent productive without letting it mutate production directly.

Human approval trigger: require a person to approve before any playbook runs against production in apply mode, before any change touches credentials, secrets, or firewall and access rules, and before a run targets more than a small, named batch of hosts. The blast radius of an unbounded `--limit` is the whole fleet, so that gate is the single most important control.

Audit and recovery: in the open-source engine, your audit trail is your Git history plus the captured run output and logs you choose to retain; the Automation Platform/AWX controller adds per-job records, RBAC, and an activity stream. After a bad run, read the job output to see which tasks changed which hosts, re-run in check mode to confirm current state, then apply a tested remediation or restore playbook to bring affected hosts back. Idempotent, version-controlled playbooks are themselves the recovery path, which is a genuine strength.

Agent readiness verdict: adequate, and strong specifically for propose-then-apply workflows. The plain-text, idempotent, check-mode model fits human-approval gating well, but the free engine lacks built-in RBAC and audit, so production agent delegation should run through the Automation Platform controller or an equivalent wrapper that enforces permissions and logging.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. The Ansible engine is an independent GPL-3.0 project, but it is stewarded and commercially backed by Red Hat, Inc. (Raleigh, North Carolina), a subsidiary of IBM. The open-source engine has no vendor data relationship; the relationship exists only if you buy the Automation Platform or a managed service.
- **EU data region:** for the open-source engine, residency is entirely your choice because it runs from your own control node and stores nothing centrally. Red Hat's managed/SaaS components default to US processing under Standard Contractual Clauses; self-managing the Automation Platform on an EU cloud region keeps the workload in the EU.
- **DPA:** publicly available. Red Hat publishes a Data Protection Addendum at redhat.com/en/about/agreements; it is not needed for pure self-hosting where you are the controller and processor, but applies if you use any Red Hat hosted or managed offering.
- **Subprocessor list:** public. Red Hat maintains a subprocessor list for its online services on the customer portal. The self-hosted engine has no subprocessors of its own.
- **Most important diligence action:** the engine's own data surface is small, so focus diligence on what your playbooks touch: where secrets are stored and rotated, which systems hold personal data, and whether the control node and any Automation Platform database are inside your EU infrastructure and properly backed up.

This is not legal advice and does not certify GDPR compliance. Self-hosting Ansible puts residency and access in your hands but makes your team responsible for secrets management, backups, patching, and access reviews.

## Alternatives

- Terraform — choose it for provisioning and managing cloud infrastructure declaratively; it complements Ansible (provision with Terraform, configure with Ansible) more than it replaces it.
- [Proxmox VE](/tools/proxmox-ve/) — a different layer of the stack: if the real need is owning the virtualization and hosting platform itself rather than automating configuration, start there and automate it with Ansible later.
- For the supported, governed version of Ansible with a web UI, RBAC, and audit, evaluate Red Hat Ansible Automation Platform directly against the free engine plus the upstream AWX project, and price the per-node subscription before committing.
- See the [scoring methodology](/methodology/) for how these judgments are weighted.
