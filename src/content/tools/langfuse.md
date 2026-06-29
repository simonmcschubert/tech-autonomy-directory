---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_langfuse
layout: layouts/article.njk
eyebrow: Tool Profile
title: Langfuse
summary: An open-source LLM engineering platform for tracing, evaluations, and prompt management, with a self-hostable MIT core and a managed cloud that offers an EU data region.
best_for: Engineering-led European SMBs running AI features in production that need traces, evaluations, and prompt management, and want either an EU-hosted cloud or full self-hosting control.
avoid_if: Teams not yet running production AI workflows, or without anyone to own a Postgres plus ClickHouse self-hosted stack.
permalink: false
source_ids:
  - source_langfuse_overview_2026_06
seo:
  primary_query: Langfuse review
  secondary_queries:
    - Langfuse open source review
    - Langfuse self hosted
    - Langfuse LLM observability for SMBs
  search_intent: comparison
  target_question: Is Langfuse a good LLM observability tool for European SMBs?
  direct_answer: >-
    Langfuse is worth shortlisting for engineering-led European SMBs that run AI features in production and need tracing, evaluations, and prompt management, with the choice of an EU cloud region (Ireland) or full self-hosting under MIT. The catch: the core is open source but SCIM, extended audit logs, and retention policies need a paid Enterprise key, and self-hosting means owning a Postgres plus ClickHouse stack.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Langfuse is an open-source LLM engineering platform (tracing, evals, prompt management) operated by Langfuse GmbH in Berlin, now owned by ClickHouse. The MIT core is fully self-hostable; the managed cloud offers an EU region (Ireland), a public DPA, and SOC 2 and ISO 27001 reports. Enterprise controls like SCIM and audit logs need a paid license.
  follow_up_questions:
    - What is Langfuse best for?
    - Is Langfuse open source and self-hostable?
    - Does Langfuse offer an EU data region and a DPA?
    - What should European SMBs verify before using Langfuse with personal data?
---

## Short Answer

Langfuse is an open-source LLM engineering platform: it captures traces of your AI calls, runs evaluations, and manages prompts and datasets in one place. It is built in TypeScript under the MIT licence, integrates with OpenTelemetry, LangChain, LlamaIndex, LiteLLM, and the OpenAI SDK, and runs either as a managed cloud or a self-hosted stack. For an engineering-led European SMB, the appeal is real: you can run AI observability in an EU cloud region or entirely on your own infrastructure, with the same code either way. The catch is twofold. The "open source" core is genuinely free, but SCIM, extended audit logs, and data-retention policies require a paid Enterprise key even when you self-host. And self-hosting is not a single container: it means running and backing up Postgres plus ClickHouse plus object storage. Langfuse was acquired by ClickHouse, Inc. in January 2026, which deepens the analytics engine but ties the roadmap to a US-headquartered owner.

## Best For

Engineering-led European SMBs that already run LLM features in production and need to see what their models and agents are actually doing: which prompts ran, what they cost, where they failed, and whether quality is drifting. Langfuse fits teams that either want an EU-hosted SaaS or have the operational muscle to self-host and keep data inside infrastructure they control. With roughly 30,000 GitHub stars and YC W23 backing, it is an established choice in the LLMOps category rather than a fringe project.

Pricing signal: the self-hosted MIT build is free for all core product features. Langfuse Cloud has a free Hobby tier (50k units/month, 30-day retention, 2 users), a Core plan at $29/month (100k units, 90-day retention, unlimited users), a Pro plan at $199/month (3-year retention, SOC 2 and ISO 27001 reports, optional Teams add-on at $300/month for SSO and fine-grained access), and Enterprise at $2,499/month. Overage runs about $8 per additional 100k units. Unlimited users on paid tiers is unusual in this category, so cost scales with trace volume, not headcount.

## Avoid If

Teams not yet running production AI workflows: if you have no live LLM features, Langfuse is solving a problem you do not have yet. Also avoid the self-hosted path if no one owns the operational reality of a Postgres plus ClickHouse plus object-storage deployment, including upgrades, backups, and restore tests; an unmanaged self-host can be riskier than the EU cloud.

Setup burden: the cloud is a quick start, but self-hosting is a multi-service stack, not a one-line install. Lock-in is moderate and mostly favourable: exports are strong (batch exports plus a full REST API and typed SDKs), so trace, prompt, and evaluation data is portable. The friction is operational, not format-based. Note that the enterprise modules ship as source but will not run without a commercial licence key, so "self-hosted and free" has a ceiling.

## Agent Fit

Delegatable actions: an agent can pull traces of failed or high-cost LLM runs via the REST API and assemble a triage queue or daily summary for a human; and it can read or update prompt versions through the native MCP server, which exposes prompt management to AI assistants directly. Both stay inside read or draft-prompt scope rather than touching production routing.

Human approval trigger: require a person to sign off before an agent promotes a prompt to the production label, changes data-retention or masking settings, or alters project membership and API keys. Prompt promotion is the moment a helpful drafting agent can silently change what every downstream LLM call does.

Audit and recovery: Langfuse versions prompts, so you can diff and roll back a prompt to a prior version after a bad change. For broader incidents, extended audit logs and SCIM are Enterprise-tier (or require a commercial key when self-hosting), so on lower tiers your recovery evidence is prompt version history plus your own backups of Postgres and ClickHouse. Test that restore before you depend on it.

Agent readiness verdict: adequate to strong for read and observability-driven automation, given the comprehensive API, batch exports, and a native MCP server; treat write actions like prompt promotion as gated until you have audit logs and tested restore in place.

## GDPR And Data Handling

- **Vendor jurisdiction:** Langfuse GmbH, Berlin, Germany (HRB 248821B, Amtsgericht Charlottenburg), with parent Finto Technologies Inc.; the project was acquired by ClickHouse, Inc. (US-headquartered) in January 2026. The operating processor is an EU entity, but ownership now sits in the US.
- **EU data region:** Langfuse Cloud offers a dedicated EU region (eu-west-1, Ireland) alongside US and Japan; self-hosting lets you keep data anywhere you choose. Select the EU region at signup, as it cannot be changed later.
- **DPA:** publicly available at langfuse.com/security/dpa, including EU Standard Contractual Clauses with UK and Swiss addenda. Execute it before processing personal data in the cloud.
- **Subprocessor list:** published at langfuse.com/security/subprocessors; review it against the region you choose, since subprocessors differ by instance.
- **Most important diligence action:** pick the EU region (or self-host in your own EU infrastructure) at the outset, sign the DPA, and confirm that the trace data you send does not include unmasked personal data, using Langfuse's masking and retention controls.

This is not legal advice and does not certify GDPR compliance. SOC 2 Type II and ISO 27001 reports plus a public DPA are good evidence, not a substitute for your own assessment of what data your traces actually carry.

## Alternatives

- [Dify](/tools/dify/) — if you want an integrated LLM app-building platform with observability included, rather than a dedicated tracing and evaluation layer over your own stack.
- [Flowise](/tools/flowise/) — for visually building LLM and agent workflows when your priority is the build surface over deep evaluation and prompt-management tooling; Langfuse can trace Flowise runs.
- LangSmith — the closest direct rival for tracing and evaluations, but it is a closed-source US SaaS with per-seat pricing, so it trades Langfuse's self-hosting and EU-region options for a more managed experience.
- See the [scoring methodology](/methodology/) behind these judgments.
