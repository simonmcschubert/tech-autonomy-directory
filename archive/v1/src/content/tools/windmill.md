---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_windmill
layout: layouts/article.njk
eyebrow: Tool Profile
title: Windmill
summary: A developer-oriented platform that turns scripts into workflows, internal apps, and scheduled jobs for teams that want governed automation with code-level control.
best_for: Technical SMBs that can own scripts, scheduled jobs, internal tools, approvals, and production credentials.
avoid_if: Teams looking for a simple Zapier-style no-code connector catalog with little engineering ownership.
permalink: false
source_ids:
  - source_windmill_overview_2026_06
seo:
  primary_query: Windmill automation review
  secondary_queries:
    - Windmill self hosted automation
    - Windmill vs n8n for small business
    - Windmill internal tools platform
  search_intent: comparison
  target_question: Is Windmill a good automation tool for European SMBs?
  direct_answer: >-
    Windmill suits technical European SMBs that want code-first automation, scheduled jobs, and internal apps they can self-host and govern. It is AGPL-3.0 with an open-core enterprise layer, built by a US-incorporated vendor with a Paris office. It is a poor fit for non-technical teams wanting a Zapier-style connector catalog, because it expects people who write and review code.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Windmill is a code-first, self-hostable automation and internal-tools platform with scripts-as-code portability, a public DPA, and named subprocessors, but buyers own hosting, upgrades, secrets, and agent governance.
  follow_up_questions:
    - What is Windmill best for?
    - Is Windmill open source and self-hostable?
    - Does Windmill have a DPA and EU hosting?
    - How portable are Windmill scripts and flows?
    - What should European SMBs verify before using Windmill?
---

## Practical Take

Windmill is the right call for a technical European SMB that wants automation, scheduled jobs, and internal tools defined in real code, and the wrong call for a business team trying to replace Zapier without engineers. It turns scripts in Python, TypeScript, Go, Bash, or SQL into flows and auto-generated UIs, positioning itself as a self-hostable alternative to Retool and Pipedream. The core software is [AGPL-3.0](https://www.windmill.dev) and self-hostable, with an open-core enterprise layer and a paid cloud. Windmill Labs, Inc. is US-incorporated but runs from San Francisco and Paris, so there is a real European presence behind it.

## Short Answer

Windmill wins when automation is genuinely engineering work: scheduled scripts, multi-step flows with retries, approval steps, and small internal apps that read and write production systems. It bites when a non-technical operator expects a polished SaaS catalog of pre-built app connectors. The model is a code platform with generated UIs, not a no-code canvas. If nobody on the team wants to own scripts, secrets, and a runtime, the control it offers turns into overhead.

## Best For

Technical SMBs and IT generalists who can own scripts, scheduled jobs, internal tools, approval workflows, and production credentials. It is most useful when one person can document where data is hosted, who has access, how scripts and flows are versioned and exported, and who reviews risky automated actions.

Pricing signal: the self-hosted Community Edition is free under AGPL-3.0 with unlimited executions, which keeps the cash cost near zero for a team willing to run it. Paid plans (cloud or self-hosted enterprise) start around $120/month and meter by seat — roughly $20/developer and $10/operator — plus worker compute at about $50 per standard worker. Costs scale with seats and parallel workers, not per task, so a small team running many jobs stays cheap while a larger team with many editors does not.

## Avoid If

Teams looking for a Zapier- or Make-style connector catalog with little engineering ownership. Windmill assumes you write and review code; the auto-generated UIs sit on top of scripts, not the other way around. Avoid it for sensitive workflows until someone has tested export, restore, permission boundaries, and the incident path on your chosen hosting model.

Setup burden needs admin ownership. Self-hosting means running the stack (workers, database, and the editor), securing credentials, and keeping it patched. The non-obvious trade-off is the open-core line: useful governance features such as SSO/SAML, audit depth, and some enterprise security controls sit behind the paid tier, so the free edition gives you the engine but not the full governance surface a regulated workflow may need.

Lock-in is low at the logic layer. Scripts and flows are plain code you can keep in Git, and the same definitions run on self-hosted or cloud. What does not move for free is secrets, worker configuration, schedules, and environment wiring, which you rebuild when you migrate.

## Agent Fit

Delegatable actions: an agent can run an approved, parameterized Windmill script from structured inputs (for example, enriching a record or generating a report), and it can trigger an internal flow through Windmill's webhook or HTTP-route endpoints when inputs, credentials, and destinations are constrained. Keep those actions narrow and prefer queued or draft outputs over direct production writes.

Human approval trigger: require approval before any script or flow mutates production data, sends customer communications, or touches billing. Windmill supports explicit approval steps inside flows; use them as the boundary that stops a useful automation tool from becoming an uncontrolled data-changing agent.

Audit and recovery: after a bad run, review the run logs, the script or flow version that executed, the inputs passed, which secrets were accessed, and the downstream systems written to. Roll back by reverting the script version and correcting the target systems from a recent backup. A bad run should have a named owner and a rollback checklist before the workflow is widened.

Agent readiness verdict: strong for technical agent use — scripts, flows, schedules, webhooks, HTTP routes, and run logs form explicit, code-level action and audit surfaces — but governance and recovery quality depend entirely on disciplined secrets, permissions, and review, plus whichever controls your tier includes.

## GDPR And Data Handling

- **Vendor jurisdiction:** Windmill Labs, Inc. is US-incorporated and operates from San Francisco and Paris. The Cloud Team DPA names Ireland's authority as the EEA lead supervisory authority and applies SCCs (Module 2) for transfers.
- **EU data region:** not a documented guarantee on cloud. Windmill Cloud is AWS-hosted under SCCs with no published EU-only region, so confirm residency by plan. Self-hosting lets you place the runtime and database in the EU yourself.
- **DPA:** publicly available. Windmill publishes a [Data Processing Addendum](https://www.windmill.dev/data_processing_addendum_team) for the Cloud Team plan, effective May 2025.
- **Subprocessor list:** publicly available. Annex 3 of the DPA names AWS (hosting), Grafana Cloud (observability), and Cloudflare (CDN/security), with 15 days' notice for new subprocessors.
- **Most important diligence action:** decide whether you self-host in the EU or accept SCC-based transfers on cloud, then confirm the hosting region, retention, and who owns security patching before personal data flows through Windmill.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes you the controller and processor, so backups, patching, and access reviews become your responsibility.

## Alternatives

- [n8n](/tools/n8n/) — a source-available, self-hostable automation tool with a far larger app-connector catalog if you want less code and more pre-built integrations.
- [Node-RED](/tools/node-red/) — an Apache-2.0 flow tool with no vendor cloud, better for event-driven and device plumbing than for code-heavy internal apps.
- [Make](/tools/make/) — a managed, operator-friendly SaaS if you would rather not run infrastructure at all.
- See the [scoring methodology](/methodology/) behind these judgments.
