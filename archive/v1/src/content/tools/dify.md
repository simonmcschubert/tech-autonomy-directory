---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_dify
layout: layouts/article.njk
eyebrow: Tool Profile
title: Dify
summary: A source-available platform for building LLM apps and agent workflows, strong on app portability and self-hosting but with US-hosted cloud and a gated DPA.
best_for: European SMBs that want to self-host a visual LLM app and agent-workflow builder in their own EU infrastructure and have someone to own updates, backups, and access reviews.
avoid_if: Teams that only need a single chat assistant, or that want to use the managed Dify Cloud for personal data without accepting US data hosting and an email-gated DPA.
permalink: false
source_ids:
  - source_dify_overview_2026_06
seo:
  primary_query: Dify review
  secondary_queries:
    - Dify self hosted review
    - Dify open source LLM platform
    - Dify for small business
  search_intent: comparison
  target_question: Is Dify a good LLM app and agent-workflow platform for European SMBs?
  direct_answer: >-
    Dify is worth shortlisting for European SMBs that want to self-host a visual LLM app and agent-workflow builder in their own EU infrastructure, where it gives real control over region and data. It is a weaker fit on the managed Dify Cloud, which stores data on AWS US-East and gates its DPA behind an email request. The catch: it is source-available, not fully open, and forbids multi-tenant resale or logo removal without a commercial license.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Dify is a mature, widely adopted (about 147k GitHub stars) platform for building LLM apps and agent workflows. Self-hosting the Community Edition gives EU residency and control; the managed cloud is US-hosted with an email-gated DPA, and the license is source-available rather than fully open.
  follow_up_questions:
    - What is Dify best for?
    - Is Dify open source and self-hostable?
    - Where does Dify Cloud store data?
    - What should European SMBs verify before using Dify with personal data?
---

## Short Answer

Dify is a platform for building LLM applications and agent workflows: a visual builder for chat apps, RAG over your own documents, and multi-step agents, plus an API to call them from other systems. It is widely adopted, with roughly 147,000 GitHub stars and a vendor claim of over 1.4 million machines running it across 175+ countries. For a European SMB, the appeal is running a serious AI app layer on infrastructure you control instead of stitching together opaque SaaS.

The catch comes in two parts. First, the licence is "source-available", not fully open: it is Apache-2.0 with added restrictions that forbid running Dify as a multi-tenant service or removing its logo without a commercial licence. Second, the managed Dify Cloud stores data on AWS in the US-East region, so the EU-residency story only holds if you self-host.

## Best For

European teams that want a self-hosted, visual layer for building and operating LLM apps and agents, and that have someone to own the platform: a developer or ops person who can run the Community Edition, keep it patched, and test restores. Self-hosting in an EU AWS region such as eu-central-1 (Frankfurt) or eu-west-1 (Ireland) gives you genuine control over data residency and access, which is the strongest reason to pick Dify over a closed SaaS.

Pricing signal: the Community Edition is free to self-host (you pay only for infrastructure and model usage). Dify Cloud is free on the Sandbox tier (200 message credits, capped storage), then Professional at $59 per month and Team at $159 per month; Enterprise is custom-priced and listed on AWS Marketplace from around $150,000 per year. The free self-host licence lowers software cost, not total cost: count hosting, model API spend, upgrades, and admin time.

## Avoid If

Teams that only need a single chat assistant or a quick FAQ bot: Dify is a platform, and its surface area is overhead you will not use. Also avoid the managed Dify Cloud for personal or regulated data unless you accept US (AWS US-East) hosting and are willing to request the DPA by email before you can read it.

Setup burden is medium to high for self-hosting: Docker Compose to start, but real ownership of upgrades, the database, the vector store, object storage, backups, and security patching. Lock-in is moderate. Apps and workflows export cleanly as DSL YAML, but your knowledge-base documents, run logs, and vector data live in the components you operate, with no documented one-click full-tenant export on Cloud, so test a complete extraction before you depend on it.

## Agent Fit

Delegatable actions: an agent can draft and revise app and workflow configurations as DSL YAML for human review before import, and triage failed runs by reading traces and summarizing which node or tool call broke, when its credentials and target workspace are tightly scoped. Keep these in a draft or staging workspace rather than letting an agent push directly to a production app.

Human approval trigger: require a person to sign off before an agent publishes or updates a live app, changes a workflow connected to production write actions or external tools, or rotates API keys. That boundary keeps Dify useful for acceleration without letting an agent quietly change a customer-facing assistant.

Audit and recovery: Dify records app logs, workflow run traces, and node-level tool calls, so you can see what an agent or app did. After a questionable change, export the current app DSL, compare it against your last known-good DSL backup, re-import the good version, and narrow the agent's permissions before re-enabling. Recovery is only as good as your DSL backup discipline and the backups of your self-hosted database and vector store.

Agent readiness verdict: adequate. The API, sandbox staging, DSL export, and native two-way MCP support (since v1.6.0, where Dify can both call MCP servers and expose its own apps as MCP servers to clients like Claude or Cursor) give a real build-test-recover loop, but permission granularity and a single full-tenant export are thin, so keep production write paths behind human approval.

## GDPR And Data Handling

- **Vendor jurisdiction:** Dify is operated by LangGenius, Inc., a Delaware-registered US company (File No. 7358523) headquartered in Sunnyvale, California, with R&D staff in China. Treat the managed cloud as a non-EU (US) vendor.
- **EU data region:** Dify Cloud stores user data on AWS in the US-East region. EU residency is available only by self-hosting the Community Edition (or the Dify Premium AWS AMI) in an EU AWS region you control.
- **DPA:** a DPA exists but is gated behind an email or account request rather than published openly; the privacy policy relies on EU Standard Contractual Clauses for transfers, and an EU GDPR representative (Instant EU GDPR Representative Ltd, Dublin) is named. Request and read the DPA before processing personal data on the cloud.
- **Subprocessor list:** no dedicated subprocessor page was found; the privacy policy names processors including AWS, Google, Cloudflare, Stripe, Brevo, Front, Sentry, and GitHub. Ask for the current authoritative list for your plan.
- **Most important diligence action:** if residency matters, self-host in your own EU AWS region; if you use Dify Cloud, obtain the DPA, the subprocessor list, and written confirmation of data location before committing personal data.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [n8n](/tools/n8n/) — if your need is workflow automation with AI steps rather than a dedicated LLM app and agent builder, and you want fully self-hostable orchestration.
- [Flowise](/tools/flowise/) — a lighter open-source LLM/agent builder if Dify's platform surface is more than your workflow needs.
- A managed SaaS assistant such as a hosted chatbot product — if admin capacity is the real bottleneck and you would rather pay for someone else to run it than self-host.
- See the [scoring methodology](/methodology/) behind these judgments.
