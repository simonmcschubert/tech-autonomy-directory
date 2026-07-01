---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_gitea
layout: layouts/article.njk
eyebrow: Tool Profile
title: Gitea
summary: A lightweight, MIT-licensed self-hosted Git forge with issues, pull requests, packages, and built-in CI, assessed for European SMBs through control, residency, export, recovery, and agent-governance trade-offs.
best_for: Teams that want a fast, lightweight self-hosted Git forge on EU infrastructure they control, and have someone to own hosting, upgrades, and restore tests.
avoid_if: Teams that need a fully managed platform with no ops owner, or a heavyweight enterprise DevOps suite with deep built-in governance.
permalink: false
source_ids:
  - source_gitea_overview_2026_07
seo:
  primary_query: Gitea review
  secondary_queries:
    - Gitea self hosted git service
    - Gitea vs Forgejo
    - Gitea for small business
  search_intent: comparison
  target_question: Is Gitea a good self-hosted developer platform for European SMBs?
  direct_answer: >-
    Gitea is worth shortlisting for European SMBs that want a fast, lightweight self-hosted Git forge they control, with someone to own hosting, upgrades, and restore tests. It ships as a single MIT-licensed binary with issues, pull requests, packages, and GitHub-Actions-compatible CI, plus a strong REST API and an official MCP server. It is a weaker fit if you want a fully managed platform with no ops owner or a heavyweight enterprise DevOps suite. The catch: restore is a manual, documented process, so test your backups.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Gitea is an MIT-licensed, self-hostable Git forge that ships as a single Go binary with issues, pull requests, packages, and built-in CI (Gitea Actions). It has a strong REST v1 API, webhooks, OAuth2, and an official MCP server, making it agent-friendly. Repositories are standard Git so export is easy, but restore is a manual documented process. The commercial Gitea Cloud and Enterprise are run by CommitGo, Inc. (Delaware, US); a community fork, Forgejo, is stewarded by a German nonprofit.
  follow_up_questions:
    - What is Gitea best for?
    - Is Gitea free and self-hostable?
    - How is Gitea different from Forgejo?
    - What should European SMBs verify before using Gitea Cloud with personal data?
---

## Short Answer

Gitea is a lightweight, self-hosted Git forge: code hosting, issues, pull requests, a package registry, and built-in CI through Gitea Actions, all in a single Go binary that runs on SQLite, MySQL, or PostgreSQL. Released under the MIT license, it sits in the same problem space as GitLab and Forgejo but is deliberately smaller and faster to run. For a European SMB, the appeal is a full developer platform you can stand up on infrastructure you control, without the operational weight of a heavier suite.

The core is genuinely free and portable. Repositories are standard Git, so you can clone or mirror them anywhere, and `gitea dump` produces a full-instance archive. The real catch is on the recovery side: there is no one-command restore, so bringing an instance back is a manual, documented procedure that you must test before you depend on it. Note too that the commercial products around Gitea (Gitea Cloud and Enterprise) are run by a US company, and a community fork, Forgejo, exists with different governance.

## Best For

Software teams that want to own their Git hosting, issues, and CI and have someone accountable for the server: a small ops owner or contracted host who will handle upgrades, monitoring, backups, and restore tests. Gitea is strongest when you want a fast, no-frills forge on EU-controlled infrastructure rather than a sprawling DevOps platform, and when a single binary plus a database is easier for you to reason about than a multi-service stack.

Pricing signal: the MIT-licensed community edition is free to self-host with unlimited users and repositories, so the main cost is operator time. If you want commercial extras, Gitea Enterprise adds SAML SSO, audit logs, and SLA support at roughly $9.50 to $19 per user per month (annual commitment), and Gitea Cloud is a separate single-tenant managed offering. Discounts for nonprofits and small companies are mentioned but not quantified; confirm terms with sales.

## Avoid If

Teams that want a fully managed experience with nobody on the hook for operations, or a heavyweight enterprise DevOps suite with deep built-in governance, compliance workflows, and a large marketplace. Gitea is a lean forge; if you need extensive built-in audit, policy, and security tooling out of the box, GitLab's larger platform or a managed SaaS fits better.

The deeper risk is not the MIT license but recovery discipline. Because there is no built-in restore command, migrating or recovering an instance means unpacking the `gitea dump` archive, moving files into place, and restoring the database dump by hand. Treat backup and restore as a project, not a checkbox: script the dump, store it off-box, and rehearse a real restore before you rely on it.

## Agent Fit

Delegatable actions: an agent can triage and manage issues and pull requests through the REST v1 API or the official Gitea MCP server (opening, labelling, commenting, listing PRs and diffs), and it can create, mirror, or migrate repositories via the API or Go SDK when inputs and destinations are tightly scoped. Access tokens carry granular permission scopes, so give an agent the narrowest scope that lets it do the job.

Human approval trigger: require a person to sign off before deleting repositories or branches, changing permissions or org membership, and any force-push to protected branches. Those actions are where an agent can quietly cause code loss or an access-control change, so they belong behind an explicit gate.

Audit and recovery: audit logs are available on the Enterprise tier (not the community edition), which weakens after-the-fact review on the free build; webhooks can stream events to your own log store as a substitute. After a bad run, use Git history to recover code (reflog, protected-branch backups, or a mirror), review webhook or Enterprise audit records for what changed, and narrow the token's scope before re-enabling. Gitea Actions gives a CI surface an agent can trigger, so gate what those workflows are allowed to touch.

Agent readiness verdict: strong for a self-hosted forge, thanks to a documented REST API, OAuth2, webhooks, and an official MCP server, but treat governance as your responsibility, since deep audit logging is an Enterprise feature and no sandbox is guaranteed.

## GDPR And Data Handling

- **Vendor jurisdiction:** the software is MIT-licensed and community-developed (the go-gitea/gitea project); the commercial Gitea Cloud and Gitea Enterprise are operated by CommitGo, Inc., a US Delaware company tied to Gitea Ltd. and led by the original maintainers. If you self-host, you are your own data controller. Treat the commercial operator as US-based.
- **EU data region:** self-hosting lets you keep data in EU infrastructure you control. For the managed Gitea Cloud, the vendor lists a Frankfurt region for storing data in the EU, but get the specific region and controlling entity confirmed in writing on your plan.
- **DPA:** no public DPA document was found. The privacy policy references a Data Protection Addendum available to organizations, so request a copy before using the hosted service with personal data.
- **Subprocessor list:** not published as a standalone list. The privacy policy notes that service providers may process data, and that any third-party analytics have signed data protection agreements, but no full current subprocessor list was found; ask the operator for it for the hosted plan.
- **Most important diligence action:** decide self-host versus Gitea Cloud first. If residency matters, self-host in your own EU infrastructure and document where repositories, database, and backups physically sit; if you use Gitea Cloud, get the DPA, the subprocessor list, and the EU (Frankfurt) region confirmed in writing.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands through control and data residency, but also makes your team responsible for backups, restore tests, patching, and access reviews.

## Alternatives

- [Forgejo](/tools/forgejo/) — the community fork of Gitea, stewarded by a German nonprofit (Codeberg e.V.); worth comparing if governance independence and an EU-registered steward matter more to you.
- [GitLab Community Edition](/tools/gitlab-community-edition/) — a heavier self-hostable platform with deeper built-in CI/CD and DevOps features if you want more than a lightweight forge.
- A managed SaaS forge when nobody can own self-hosting; the trade-off is residency and control for less operational burden.
- See the [scoring methodology](/methodology/) behind these judgments.
