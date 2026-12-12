---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_papercups
layout: layouts/article.njk
eyebrow: Tool Profile
title: Papercups
summary: An MIT-licensed, self-hostable live-chat and customer-messaging tool positioned as an Intercom alternative, now in maintenance mode, assessed for European SMBs through control, recovery, and agent-governance trade-offs.
best_for: Small teams that want a self-hosted live-chat widget they fully own and are comfortable maintaining an Elixir/PostgreSQL stack themselves.
avoid_if: Teams that need an actively developed, supported, omnichannel support platform or cannot run their own infrastructure.
permalink: false
source_ids:
  - source_papercups_overview_2026_06
seo:
  primary_query: Papercups review
  secondary_queries:
    - Papercups open source review
    - Papercups self hosted live chat
    - Papercups Intercom alternative
  search_intent: comparison
  target_question: Is Papercups a good customer support tool for European SMBs?
  direct_answer: >-
    Papercups is an MIT-licensed, self-hostable live-chat widget pitched as an open-source Intercom alternative. It fits small European teams that want to own their chat data on EU infrastructure and can run an Elixir/PostgreSQL stack. The decisive catch is that the project is in maintenance mode, so expect bug fixes only, no new features, and plan to own upgrades and forks yourself.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Papercups is an MIT-licensed, self-hostable live-chat tool for embedding a customer chat widget on your site. It fits self-hosting teams that want data ownership on EU infrastructure, but it is in maintenance mode, so treat it as a stable-but-frozen base, not a growing platform.
  follow_up_questions:
    - What is Papercups best for?
    - Is Papercups still maintained?
    - Is Papercups self-hostable and suitable for European SMBs?
    - What should a buyer verify before using Papercups with personal data?
---

## Short Answer

Papercups is an MIT-licensed live-chat and customer-messaging tool you embed as a widget on your website, built in Elixir/Phoenix on PostgreSQL and pitched since its 2020 Y Combinator launch as a self-hostable Intercom alternative for teams with privacy concerns about sending customer data to a third party. For a European SMB, the appeal is concrete: run it on your own EU infrastructure and the conversation data stays in an environment you control.

The decisive catch is the project's own status. The repository is explicitly "in maintenance mode": the team accepts pull requests and major bug fixes but plans no major new features. With roughly 6,100 GitHub stars it has a real but modest community. Treat Papercups as a stable, frozen base you adopt with eyes open, not a platform that will keep pace with omnichannel incumbents.

## Best For

Small European teams that want a self-hosted live-chat widget they fully own and are comfortable running themselves. If you can stand up Docker and PostgreSQL, embed the widget, and connect Slack or Mattermost so agents reply from where they already work, Papercups gives you a genuine data-ownership story for website chat without a per-seat SaaS bill.

Pricing signal: the open-source build is free to self-host under the MIT license. A managed cloud at app.papercups.io has existed (historically a free tier plus paid tiers around $34 and $94 per month), but the public pricing page returned a 404 at review time, which is consistent with maintenance mode. If you need the hosted option, confirm current plans, numbers, and that it is still sold before committing. The honest default here is self-hosting, where your real cost is your own hosting, upgrades, and admin time.

## Avoid If

Teams that need an actively developed, vendor-supported, multi-channel support suite. A frozen feature set means no roadmap for new channels, AI triage, or reporting depth, and a thin core team means slow security and dependency patching. If a CVE lands in a dependency, you may be the one shipping the fix. Avoid Papercups when nobody on your side can own the Elixir/PostgreSQL stack, security updates, and restore testing.

Setup burden is medium to high. Self-hosting means servers, upgrades, monitoring, and backups are your job. Lock-in is moderate: there is a REST API and webhooks for programmatic access, but no documented one-click full-account export, so your practical export and restore path is PostgreSQL-level backups. Test that path before you depend on it.

## Agent Fit

Delegatable actions: an agent can draft suggested replies and canned responses for an agent to review, and triage incoming conversations by topic and priority (assign, tag, prioritize) using the REST API. The webhook stream lets an agent react to new conversations and messages in near real time. Keep early automation in draft or queue mode rather than letting an agent send directly.

Human approval trigger: require a person to approve before an agent sends a customer-facing reply or closes a complaint conversation. That single boundary keeps Papercups useful for acceleration without letting an agent create a silent support incident in front of customers.

Audit and recovery: conversation and message history is your audit trail; pair it with database-level logging on your self-hosted instance. After a bad agent run, identify the affected conversations and statuses, restore from a tested PostgreSQL backup where records were corrupted, and tighten the agent's API key scope before re-enabling the workflow.

Agent readiness verdict: adequate for reply-drafting and triage assistance, but limited for autonomous production action. The API and webhooks are usable building blocks, but permission granularity, sandboxing, and recovery all depend on the deployment you build and maintain. There is no MCP support.

## GDPR And Data Handling

- **Vendor jurisdiction:** Papercups, Inc. is a US company (Y Combinator S20, founders San Francisco-based). No EU establishment was found. The software itself is MIT-licensed and community-maintainable.
- **EU data region:** self-hosting on your own EU infrastructure (Docker, or your own Heroku/AWS region) keeps data in an environment you control. The managed cloud at app.papercups.io runs on US infrastructure; treat it as a US transfer.
- **DPA:** no public Data Processing Agreement was found at review time. If you use the managed cloud, request one before handling personal data; for self-hosting, you are the controller and operator.
- **Subprocessor list:** not published. Confirm with any host or support vendor you contract.
- **Most important diligence action:** decide self-hosted versus cloud first. If residency matters, self-host on EU infrastructure and own backups, patching, and access reviews; if you use the cloud, get the DPA, subprocessor list, and data region in writing, and verify the service is still actively offered.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for upgrades, patching, backups, and restore tests.

## Alternatives

- [Chatwoot](/tools/chatwoot/) — an actively developed open-source customer-engagement platform with broader omnichannel support, a better fit when you want self-hosting plus a living roadmap.
- [Crisp](/tools/crisp/) — a managed live-chat and inbox option when admin capacity is the real bottleneck and you would rather buy support than run a stack.
- [Help Scout](/tools/help-scout/) — a mature hosted shared-inbox and help-desk product if reliability and support track record matter more than self-hosting.
- See the [scoring methodology](/methodology/) behind these judgments.
