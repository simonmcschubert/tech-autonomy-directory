---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_woodpecker_ci
layout: layouts/article.njk
eyebrow: Tool Profile
title: Woodpecker CI
summary: A lightweight, self-hosted, Apache-2.0 continuous integration engine (a community fork of Drone) with YAML config-as-code pipelines, assessed for European SMBs through control, portability, and agent-governance trade-offs.
best_for: Teams already self-hosting a Git forge who want a free, lightweight CI engine with pipelines defined as YAML in their own repositories, and someone to own the server, agents, and database.
avoid_if: You want managed, zero-ops CI or a large marketplace of ready-made integrations rather than Docker-step pipelines you assemble and host yourself.
permalink: false
source_ids:
  - source_woodpecker_ci_overview_2026_07
seo:
  primary_query: Woodpecker CI review
  secondary_queries:
    - Woodpecker CI self hosted
    - Woodpecker CI vs Drone
    - Woodpecker CI for small business
  search_intent: comparison
  target_question: Is Woodpecker CI a good self-hosted CI engine for European SMBs?
  direct_answer: >-
    Woodpecker CI is worth shortlisting for European SMBs that already self-host a Git forge and want a free, Apache-2.0 CI engine with pipelines defined as YAML in their own repositories. It is a weaker fit if you want managed, zero-ops CI or a large marketplace of integrations. The catch: there is no commercial vendor and no hosted service, so your team owns the server, agents, database, backups, and upgrades.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Woodpecker CI is an Apache-2.0, self-hosted continuous integration engine and a community fork of Drone. Pipelines are YAML files in your Git repository, steps run in Docker containers, and it integrates with GitHub, GitLab, Gitea, Forgejo, and Bitbucket via OAuth and webhooks. There is no vendor SaaS, so residency and all operations are yours.
  follow_up_questions:
    - What is Woodpecker CI best for?
    - Is Woodpecker CI free and self-hostable?
    - What Git forges does Woodpecker CI support?
    - What should European SMBs verify before using Woodpecker CI?
---

## Short Answer

Woodpecker CI is a lightweight, self-hosted continuous integration engine. It began in 2019 as a community fork of Drone 0.8, kept under the Apache-2.0 licence after Drone itself moved to a proprietary model, and it remains community-maintained (funded through Open Collective and GitHub Sponsors) rather than owned by a company. You define pipelines as YAML files in a `.woodpecker/` directory inside your repository, and each step runs in a Docker container. It connects to a Git forge (GitHub, GitLab, Gitea, Forgejo, or Bitbucket) over OAuth and receives pushes, pull requests, and tags via webhooks.

For a European SMB, the appeal is a small, free CI engine you run entirely on your own infrastructure, with the pipeline definition living as portable YAML in Git. The trade-off is that there is no managed option: you run the server, one or more agents, and a database, and you own upgrades, secrets, backups, and recovery.

## Best For

Teams that already self-host a Git forge such as Gitea, Forgejo, or GitLab CE and want a CI engine that matches that do-it-yourself posture. Woodpecker is strongest when you value keeping build infrastructure and source code on infrastructure you control, when your builds fit a Docker-step model, and when someone on the team can own the server, agents, and database over time.

Pricing signal: Woodpecker is free and open source under Apache-2.0, with no paid tiers and no commercial vendor; the project is community-funded via Open Collective and GitHub Sponsors. There is no licence spend at all. The real cost is operator time and infrastructure for the server, agents, and the backing database (SQLite, MySQL, or Postgres).

## Avoid If

Teams whose actual need is managed, zero-ops CI where someone else runs the control plane, patches it, and guarantees uptime. Woodpecker gives you the engine, not a service; if nobody can own hosting and upgrades, a hosted CI platform fits better.

You should also look elsewhere if you expect a large marketplace of pre-built integrations and one-click steps. Woodpecker pipelines are assembled from Docker images and YAML, which is flexible but hands-on. One more caveat on portability: because Woodpecker descends from Drone, its YAML is similar to but not identical to Drone or other CI systems, so moving pipelines to a different engine later means rewriting some syntax and migrating build history out of the database.

## Agent Fit

Delegatable actions: an agent can trigger, restart, and inspect pipeline runs through the documented REST API or the `woodpecker-cli`, reporting failures and surfacing logs for review. It can also draft or update pipeline definitions as YAML and open them as a pull request against the repository, so the change is reviewed and versioned before it ever runs. Keep early automation to reporting and proposing changes rather than directly editing live pipelines.

Human approval trigger: require a person to sign off before changing secrets, before merging pipeline edits that touch production deploys, and before administrative actions such as adding or removing repositories or agents. Those are the points where an agent could leak a credential or push an unreviewed deploy.

Audit and recovery: pipeline definitions are versioned YAML in Git, so any bad change is revertable through the forge's normal history and pull-request flow. Build logs give a partial after-the-fact trail, while secrets and run history live in Woodpecker's own database, so genuine recovery depends on your database backup and restore procedure. After a bad run, revert the pipeline YAML in Git, restore database state if needed, and rotate any secret that may have been exposed.

Agent readiness verdict: good for CI tasks, because the API, CLI, webhooks, and config-as-code give agents deterministic, reviewable surfaces, provided deploy-affecting changes and secret edits stay behind human approval.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no commercial vendor. Woodpecker CI is a community-maintained open-source project with no single controlling company, so there is no vendor jurisdiction to assess and no headquarters country to name. When you deploy it, you are the operator and data controller.
- **EU data region:** Woodpecker is self-hosted only; there is no vendor SaaS. Data residency is whatever your own deployment provides, so keeping the server, agents, and database in EU infrastructure is an outcome you control directly rather than a vendor promise to confirm.
- **DPA:** not applicable in the usual sense and none found, because there is no processor to sign a data processing agreement with. If you run Woodpecker on third-party hosting, the relevant DPA is with your infrastructure provider, not with the Woodpecker project.
- **Subprocessor list:** not published and not applicable, since the project does not process your data on your behalf. Any subprocessors are the ones you introduce through your own hosting and integrations.
- **Most important diligence action:** treat Woodpecker as infrastructure you own end to end. Document where the server, agents, database, secrets, and backups physically sit, confirm the DPA and region with whatever cloud or hosting provider you run it on, and put a tested database backup and restore procedure in place.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting keeps data residency and access in your hands through control and jurisdiction over your own infrastructure, but it also makes your team responsible for backups, restore tests, patching, and access reviews.

## Alternatives

- [Forgejo](/tools/forgejo/) — a self-hosted Git forge that Woodpecker integrates with directly and that also offers its own integrated CI/CD, worth comparing if you want forge and CI from one project.
- [GitLab Community Edition](/tools/gitlab-community-edition/) — a self-hosted platform that bundles forge and CI/CD together, a heavier all-in-one alternative to running Woodpecker beside a lightweight forge.
- [Gitea](/tools/gitea/) — the lightweight self-hosted forge Woodpecker is commonly paired with, with its own Actions-style CI as a comparison point.
- See the [scoring methodology](/methodology/) behind these judgments.
