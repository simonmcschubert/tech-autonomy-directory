---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_dokku
layout: layouts/article.njk
eyebrow: Tool Profile
title: Dokku
summary: A small, MIT-licensed, single-host PaaS built on Docker that gives you Git-push, Heroku-style deploys on a server you own, in exchange for owning every operational responsibility yourself.
best_for: Technical European SMBs and solo developers who want Heroku-style Git-push deploys on their own EU server and have the Linux/Docker skills to run it.
avoid_if: Teams without server administration capacity, or anyone who needs multi-node scaling, a managed control plane, or a vendor on the hook for uptime.
permalink: false
source_ids:
  - source_dokku_overview_2026_06
seo:
  primary_query: Dokku review
  secondary_queries:
    - Dokku self hosted Heroku alternative
    - Dokku PaaS for small business
    - Dokku vs CapRover
  search_intent: comparison
  target_question: Is Dokku a good self-hosted PaaS for European SMBs?
  direct_answer: >-
    Dokku is a strong fit for technical European SMBs that want Heroku-style Git-push deploys on a single EU server they control, under an MIT license with no hosted dependency. The real catch is operations: you own OS patching, Docker security, backups, and restore testing. Self-hosting puts data residency in your hands but makes recovery your job, and the base build is CLI-only.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Dokku is a mature, MIT-licensed, single-host PaaS that runs Heroku-compatible Git-push deploys on a server you own, giving full data residency control but making patching, backups, and restore testing entirely your responsibility. The open-source build is CLI/SSH only; a paid Pro add-on adds a web UI and REST API.
  follow_up_questions:
    - What is Dokku best for?
    - Is Dokku free and open source?
    - How does Dokku handle backups and data export?
    - What should European SMBs verify before running Dokku in production?
---

## Short Answer

Dokku is the smallest self-hosted Platform-as-a-Service you are likely to meet: an MIT-licensed, Docker-powered system that turns a single Linux server into your own Heroku. You `git push` an app, it builds with Heroku buildpacks or a Dockerfile, and it runs in a container behind an automatically configured reverse proxy. First released in 2013 with roughly 32,000 GitHub stars and still shipping releases (v0.38.20 in June 2026), it is one of the most established options in the self-hosted PaaS category.

For a European SMB, the appeal is concrete: deploys feel like Heroku, but the server, the data, and the region are all yours. The catch is equally concrete. Dokku is built around a single host, it is driven from the command line, and it is maintained primarily by one person and funded through Open Collective. You get control by accepting responsibility for OS patching, Docker security, backups, and restore drills. Nobody is on call but you.

## Best For

Technical European SMBs, agencies, and solo developers who already have Linux and Docker comfort and want predictable, low-cost hosting on infrastructure they choose. It shines for a handful of web apps, internal tools, staging environments, and side services where a buildpack or Dockerfile workflow matters more than a web dashboard, and where keeping data on a German or French VPS is a feature rather than a chore.

Pricing signal: the core platform is free and MIT-licensed, so the only floor cost is your server (a small EU VPS runs roughly EUR 5-20 per month). The optional Dokku Pro add-on is a one-time lifetime license advertised at around USD 849 (early-bird, expected to rise) and adds a web UI, a JSON REST API, HTTP(S) Git push, team management, and email support, covering one production plus two pre-production servers. The free license keeps software cost near zero, but the real budget line is operations time.

## Avoid If

Teams without server administration capacity, or where nobody is clearly accountable for security updates, access reviews, and restore testing. Unmanaged self-hosting can create more risk than a well-governed managed platform. Avoid it too if you need to scale across multiple nodes, want a polished admin UI out of the box, or need a vendor contractually on the hook for uptime and incident response.

Setup burden is medium to high and ongoing. Lock-in, by contrast, is low: apps are ordinary Git repositories plus Docker images, config and datastores export via tar and per-plugin commands, and buildpack apps are standard Heroku-style projects. But low lock-in is not the same as easy recovery. Restoring after a server loss is a manual rebuild: re-deploy each app, re-run plugin hooks, and re-import datastores, with the documentation itself warning that filesystem snapshots of live databases may be partially written.

## Agent Fit

Delegatable actions: an agent can deploy a reviewed application revision by triggering a `git push` to a pre-production Dokku remote, and it can run datastore exports on a schedule (`dokku postgres:export`) to produce off-host backups. With Dokku Pro's REST API, an agent could also read app and process status to summarize deployment drift. Keep all of this scoped to non-production apps and to credentials that cannot touch the host's root shell.

Human approval trigger: require a person to approve before promoting a build to production, changing environment variables that hold secrets, destroying an app or service (`dokku apps:destroy`, `dokku postgres:destroy`), or running anything that needs root on the host. On a single-host PaaS those commands are effectively irreversible without a tested backup.

Audit and recovery: Dokku's event logs and the background `dokku-event-listener` record container and process state changes, and command history plus deploy logs give a partial trail of what happened. After a questionable agent run, inspect recent deploys and config changes, roll the app back to a previous release or redeploy from the known-good Git commit, and re-import the most recent datastore export. A recent, tested tar of `/home/dokku` and `/var/lib/dokku` plus per-database dumps is your real rollback path.

Agent readiness verdict: limited. The base build offers no API, OAuth, or fine-grained permissions, so safe delegation depends on you wrapping the CLI/SSH surface in your own guardrails; Dokku Pro's REST API and team management raise this to adequate for scoped, non-production tasks, but never treat host-level access as agent-safe.

## GDPR And Data Handling

- **Vendor jurisdiction:** Dokku is an independent, MIT-licensed open-source project (created by Jeff Lindsay, maintained by Jose Diaz-Gonzalez). There is no hosted service and no vendor data processor. The optional Dokku Pro commercial license is sold by the maintainer as an individual, based in New York City, USA, with no separate legal entity named.
- **EU data region:** entirely your choice. Dokku stores nothing off-host, so residency is determined by where you place the server. Pick an EU host and provider if residency matters.
- **DPA:** not applicable to pure self-hosting (no processor relationship with the project). A DPA is still required from your hosting provider, and from anyone you contract for managed Dokku or support.
- **Subprocessor list:** none from the project itself. The relevant subprocessors are your VPS or cloud provider and any backup-storage vendor; confirm their lists.
- **Most important diligence action:** before running personal data on Dokku, document where each app and datastore physically sits, sign a DPA with your hosting provider, and test a full backup-and-restore on a clean server so recovery is proven, not assumed.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but also makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [CapRover](/tools/caprover/) — a self-hosted PaaS with a built-in web dashboard and one-click app store, friendlier if you want a UI rather than a CLI-first workflow.
- Coolify or Dokploy — newer, UI-driven self-hosted PaaS options with multi-server support, if you expect to outgrow Dokku's single-host model.
- [Docker](/tools/docker/) — the layer underneath Dokku, if you would rather compose and orchestrate containers directly without the PaaS conveniences.
- See the [scoring methodology](/methodology/) behind these judgments.
