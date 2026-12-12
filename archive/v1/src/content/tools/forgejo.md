---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_forgejo
layout: layouts/article.njk
eyebrow: Tool Profile
title: Forgejo
summary: A lightweight, self-hosted Git forge stewarded by a Berlin-registered nonprofit, with code hosting, issues, a REST API, and built-in CI through Forgejo Actions.
best_for: Small European teams that want to own their Git hosting, issues, and CI on EU infrastructure they control, and have someone to run it.
avoid_if: Teams that need a managed cloud, an enterprise DevOps platform, or have no one accountable for upgrades, backups, and access reviews.
permalink: false
source_ids:
  - source_forgejo_overview_2026_06
seo:
  primary_query: Forgejo review
  secondary_queries:
    - Forgejo self hosted Git
    - Forgejo vs Gitea
    - Forgejo for small business
  search_intent: comparison
  target_question: Is Forgejo a good self-hosted Git forge for European SMBs?
  direct_answer: >-
    Forgejo is a strong shortlist pick for European SMBs that want self-hosted Git hosting, issues, and CI on EU infrastructure they control. It is GPLv3+, free to run, and stewarded by Codeberg e.V., a Berlin nonprofit. The real catch is operations: there is no project cloud, so you own hosting, upgrades, backups, and restore testing.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Forgejo is a GPLv3+, self-hosted Git forge stewarded by Berlin-based Codeberg e.V., offering code hosting, issues, a REST API, and built-in Actions CI. It fits European SMBs that want EU-controlled developer tooling and can staff the operations; there is no managed cloud from the project itself.
  follow_up_questions:
    - What is Forgejo best for?
    - Is Forgejo self-hostable and based in the EU?
    - How is Forgejo different from Gitea?
    - What should European SMBs verify before running Forgejo with personal data?
---

## Short Answer

Forgejo is a self-hosted Git forge: code hosting, issues, pull requests, a packages registry, a REST API, and built-in CI through Forgejo Actions, all in one lightweight server you run yourself. It is a hard fork of Gitea, started in December 2022 after Gitea's IP moved to a for-profit company, and it is now stewarded by Codeberg e.V., a registered nonprofit in Berlin. For a European SMB the appeal is concrete: a GitHub-style workflow that lives entirely on infrastructure you choose, under EU governance, licensed GPLv3+ (it was MIT through v8.0, then moved to copyleft in v9.0). The catch is equally concrete: there is no managed cloud from the project, so "self-hosted" means you own the servers, upgrades, backups, and incident cleanup.

## Best For

Small European teams that want to control their developer platform end to end: private Git repositories, issue tracking, code review, and CI on a single machine they administer, with data in an EU region by their own choice. Forgejo is deliberately light, so it runs comfortably on a modest VPS rather than demanding a Kubernetes cluster, which suits a team that wants ownership without a platform team. The fact that the steward, Codeberg e.V., is a Berlin nonprofit outside the reach of the US CLOUD Act is a real governance signal, not marketing.

Pricing signal: the software is free under GPLv3+, with no per-seat licence. Your cost is operations: a server (a small VPS is enough for many SMB teams), storage for repositories and backups, upgrade time, and monitoring. The "free" headline is genuine, but budget admin hours, not zero.

## Avoid If

Teams that need a managed cloud they can sign up for, an enterprise DevOps suite with deep compliance dashboards and SSO out of the box, or vendor SLAs. Forgejo gives you none of those directly; it gives you software. Also avoid it when nobody is clearly accountable for security updates, access reviews, and tested restores, because an unpatched, unmonitored self-hosted forge is a bigger risk than a well-governed hosted tool.

Setup burden is moderate: a single binary or container is quick to stand up, but doing it properly (TLS, backups, an Actions runner, upgrade discipline) is real work. Lock-in is low. The `forgejo dump` command packages files and the database into one ZIP, repositories migrate over Git, and the REST API exposes issues and metadata, so leaving is mechanical rather than blocked.

## Agent Fit

Delegatable actions: an agent can triage issues (apply labels, post a templated first response, group duplicates) through the REST API, and it can open or update draft pull requests, comment on review threads, and report CI status from Forgejo Actions runs. Scope tokens to specific repositories and keep early automation in draft or comment mode rather than direct writes to shared branches.

Human approval trigger: require a person to approve before merging to a protected branch, publishing a package or release, changing repository or org permissions, or rotating deploy keys. Forgejo's branch protection and granular team permissions make those gates enforceable rather than advisory.

Audit and recovery: Git history is itself an audit trail, and Forgejo records webhook delivery history plus CI logs; combine those with repository activity to reconstruct what an agent did. Recovery rests on your own `forgejo dump` backups and the immutability of Git, so a recent dump plus a named admin gives a real rollback path. Note that platform-level admin audit logging is less comprehensive than enterprise suites, so treat it as partial.

Agent readiness verdict: adequate to strong for repository-scoped automation, because the API, webhooks, scoped tokens, and branch protection give an agent clear action surfaces and enforceable boundaries; it is limited mainly by audit-log depth and the absence of a managed-cloud governance layer, both of which you must compensate for operationally.

## GDPR And Data Handling

- **Vendor jurisdiction:** Independent free-software project; domains and trademarks are held by Codeberg e.V., a nonprofit association (eingetragener Verein) registered in Berlin, Germany. Project governance and trademark therefore sit inside the EU.
- **EU data region:** Self-hosted only, so your data is wherever you run it. Deploy in an EU region (your own infrastructure or an EU host) and the workload stays in the EU by your choice. There is no project-run cloud to question on residency.
- **DPA:** Not applicable to the software itself, because the project is not your processor. If you use a managed host, an Actions runner provider, or Codeberg.org's public instance, get the DPA from that operator.
- **Subprocessor list:** None for the self-hosted software. Any subprocessors are those of whatever hosting, storage, or CI-runner providers you choose, so list them yourself.
- **Most important diligence action:** Decide the deployment model first. If you self-host, write down where personal data sits and prove your backup and restore once on real repositories; if you use a managed host or public instance, get that operator's DPA, subprocessor list, and EU region in writing before storing personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [GitLab Community Edition](/tools/gitlab-community-edition/) — a heavier, self-hostable DevOps platform if you need built-in security scanning, deep CI/CD, and enterprise admin, at the cost of more operational weight than Forgejo.
- Gitea — the project Forgejo forked from, very similar in feel; choose it only after weighing its for-profit governance against Forgejo's nonprofit, EU-based stewardship.
- [Docker](/tools/docker/) and a self-managed stack underneath whichever forge you pick, since the real ownership question is who runs the host, not just which Git server you choose.
- See the [scoring methodology](/methodology/) behind these judgments.
