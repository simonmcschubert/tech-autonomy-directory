---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_librechat
layout: layouts/article.njk
eyebrow: Tool Profile
title: LibreChat
summary: An MIT-licensed, self-hostable chat front end that puts many model providers (OpenAI, Anthropic, Azure, local models) behind one controlled interface with agents, MCP, and multi-user auth.
best_for: European teams that want one self-hosted, audited interface to multiple AI model providers, with user accounts and data kept in their own MongoDB.
avoid_if: Teams that want a vendor-managed, compliance-by-default AI assistant without running infrastructure or owning model-provider data flows.
permalink: false
source_ids:
  - source_librechat_overview_2026_06
seo:
  primary_query: LibreChat review
  secondary_queries:
    - LibreChat open source review
    - LibreChat for small business
    - LibreChat self hosted
  search_intent: comparison
  target_question: Is LibreChat a good AI chat and agents platform for European SMBs?
  direct_answer: >-
    LibreChat is worth shortlisting for European SMBs that want a self-hosted,
    MIT-licensed interface to multiple AI providers, with accounts, chat logs,
    and agents kept in their own MongoDB. The real catch is that it is a front
    end: every connected model provider is a separate data flow, and you own
    hosting, backups, and access reviews. There is no built-in audit log.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    LibreChat is an MIT-licensed, self-hostable AI chat platform (~40k GitHub
    stars) that fronts many model providers with agents, MCP, and RBAC. Data
    sits in your own MongoDB, so residency is your choice, but connected
    providers see prompts and there is no native audit log.
  follow_up_questions:
    - What is LibreChat best for?
    - Is LibreChat free and self-hostable?
    - Does LibreChat keep data in the EU?
    - What should European SMBs verify before delegating work to LibreChat agents?
---

## Short Answer

LibreChat is an open-source, self-hostable chat interface that sits in front of many AI model providers (OpenAI, Anthropic, Azure OpenAI, Google, Mistral, OpenRouter, and local models via Ollama) and adds agents, Model Context Protocol (MCP) tools, a code interpreter, conversation search, and multi-user authentication. Released in early 2023 by Danny Avila and licensed under the permissive MIT licence, it has roughly 40,000 GitHub stars and 300+ contributors, so adoption is established rather than experimental. In November 2025, Avila and his team were acquired by ClickHouse, with the project staying MIT and open source.

For a European SMB, the appeal is a single controlled doorway to whichever models you trust, with user accounts and chat history stored in your own MongoDB instead of a vendor's black box. The catch is that LibreChat is a front end, not a model: every provider you connect is a separate data flow to a separate jurisdiction, you own the hosting and backups, and there is no built-in audit log of who did what.

## Best For

Teams that want one self-hosted interface to several model providers, with their own accounts, roles, and conversation history rather than scattered personal ChatGPT and Claude logins. The enterprise identity pieces small teams usually pay for, SAML, OIDC, LDAP, and role-based access control, are in the open-source core with no paywalled tier, which is unusual and genuinely useful. Pair it with local or EU-hosted models and the prompt data need never leave your control.

Pricing signal: the software is free under the MIT licence; there is no per-seat fee and no SaaS subscription for the self-hosted build. Your real costs are infrastructure (a small VPS is roughly $5 to $20 per month), the pay-as-you-go API bills from whichever model providers you connect, and your own admin time. Managed LibreChat hosting through third parties such as Elestio starts around $16 per month per instance and shifts patching, backups, and monitoring to the provider.

## Avoid If

Teams that want a vendor-managed, compliance-by-default AI assistant without running infrastructure. LibreChat gives you control and hands you the operational bill: someone must own upgrades, TLS, MongoDB backups, restore tests, and access reviews, and the project ships weekly, so behaviour and config options move quickly. If nobody is clearly accountable for that, an unmanaged self-hosted LibreChat is more risk, not less.

Setup burden is medium. A Docker Compose start is quick, but a production deployment means securing MongoDB, configuring providers and keys, wiring up SAML or OIDC, and standing up backups. Lock-in is low on the surface, since configuration lives in version-controllable `.env` and `librechat.yaml` files and conversations export to JSON, Markdown, text, or screenshots. The catch is that the durable data is your MongoDB plus the file store; exporting chats is not a backup, so test a full restore before you depend on it.

## Agent Fit

Delegatable actions: an agent can run retrieval and drafting over your own documents through file search with citations and the code interpreter (for example, summarising an uploaded report or extracting figures), and it can call scoped MCP tools or OpenAPI Actions against business systems when the credentials and target are tightly constrained. Keep these read-or-draft first, and expose write tools only after you trust the scope.

Human approval trigger: require a person before an agent is wired to any MCP server or Action that can write to production, send external messages, or move money. Because MCP servers can expose dozens of tools, also gate which servers an agent may load. That boundary keeps a helpful agent from becoming a silent operator of your stack.

Audit and recovery: LibreChat has per-agent Access Control Lists (viewer, editor, owner) and admin controls to enable or disable agent sharing and creation platform-wide, but it does not ship a built-in audit log of agent actions. So recovery leans on the underlying systems: check conversation history, the MongoDB record of agents and permissions, and the logs of any connected MCP or Action target; restore the affected downstream system from its own backup; then narrow the agent's tool access before re-enabling it.

Agent readiness verdict: adequate. The action surfaces (Agents API, MCP, Actions, code interpreter) and RBAC are strong for an open-source tool, but the absence of native action auditing means accountability has to come from the systems you connect, not from LibreChat itself.

## GDPR And Data Handling

- **Vendor jurisdiction:** US. The project is MIT-licensed and led by founder Danny Avila and team, who joined ClickHouse, Inc. (San Francisco) in a November 2025 acquisition; the project remains open source. The separate hosted API service is operated by LibreChat, LLC, a Florida entity under Florida law. Confirm the legal entity behind any managed or support contract you sign.
- **EU data region:** your choice when self-hosted. Accounts, chat logs, and config live in your own MongoDB and file store, so EU residency is an infrastructure decision, not a vendor setting. But any connected model provider (OpenAI, Anthropic, and similar) receives prompt data in its own region unless you use EU-hosted or local models.
- **DPA:** none found at the project level, and not needed for pure self-hosting where you are the controller. Request one from any managed host, support vendor, and crucially from each model provider you connect.
- **Subprocessor list:** not published for the application. The project privacy policy covers only the documentation site. Your real subprocessor list is the set of model providers and the host you choose, so build it yourself.
- **Most important diligence action:** map every model provider you connect and treat each as a third-country data transfer to assess, then confirm your MongoDB and file-store residency and that your backup-and-restore actually works.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, access reviews, and the data flows to every connected provider.

## Alternatives

- [Open WebUI](/tools/open-webui/) — a similar self-hosted multi-provider chat front end with a strong local-model and RAG focus; compare if Ollama-first, offline use is your priority.
- [Dify](/tools/dify/) — a self-hostable platform if you need visual app and workflow building around LLMs, not just a chat interface and agents.
- [Flowise](/tools/flowise/) — a self-hostable, low-code builder for LLM agents and pipelines if drag-and-drop orchestration matters more than a polished chat UX.
- See the [scoring methodology](/methodology/) behind these judgments.
