---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_crisp
layout: layouts/article.njk
eyebrow: Tool Profile
title: Crisp
summary: A French, EU-hosted business-messaging and support suite combining live chat, a shared and omnichannel inbox, a help centre, and an AI chatbot, priced per workspace rather than per seat.
best_for: Small European teams that want affordable live chat, a shared inbox, and a help centre from an EU vendor that stores data inside the EU.
avoid_if: You need deep enterprise ticketing, granular role-based permissions, and mature reporting across a large support operation.
permalink: false
source_ids:
  - source_crisp_overview_2026_06
seo:
  primary_query: Crisp support
  secondary_queries:
    - Crisp chat review
    - European customer support software
    - Crisp vs Intercom
  search_intent: comparison
  target_question: Is Crisp a good customer support tool for European SMBs?
  direct_answer: >-
    Crisp is a strong fit for small European teams that want affordable live
    chat, a shared inbox, and a help centre from a French vendor that hosts all
    data inside the EU. Pricing is per workspace, not per seat, so small teams
    pay less than with Zendesk or Intercom. The catch: permissions are coarse
    (Owner or Member only) and reporting is light for larger support operations.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Crisp is a French, EU-hosted customer-messaging suite with live chat, a
    shared inbox, a help centre, and an AI chatbot, priced per workspace. It
    suits small European teams that value EU data residency and predictable
    cost, but its two-role permission model and light reporting make it a poor
    fit for large or compliance-heavy support operations.
  follow_up_questions:
    - What is Crisp best for?
    - Where does Crisp store its data?
    - How does Crisp pricing compare with Intercom?
    - What can an AI agent safely do in Crisp?
---

## Short Answer

Crisp is a customer-messaging suite from Crisp IM, a French company in Nantes: live chat, a shared inbox that pulls in email and (on higher plans) WhatsApp, Instagram, and SMS, a knowledge base, and a built-in AI chatbot. The standout for a European SMB is that it is genuinely European, not just marketed that way: the company is French and all customer data is hosted inside the EU, in Amsterdam and Frankfurt. Pricing is per workspace with a bundle of seats, not strictly per seat, so a small team pays a predictable flat fee rather than scaling cost linearly with headcount. The real catch is depth: permissions come in exactly two flavours (Owner or Member), reporting is light, and there is no self-hosting option, so you are trusting the vendor's operations.

## Best For

Small European teams that want live chat, a shared inbox, and a help centre running quickly, from a vendor whose data residency story holds up. If EU data storage matters to your customers or your buyers, Crisp lets you say data stays in the EU and back it with named hosting locations, which is more than many support tools can offer. The per-workspace pricing also rewards small teams that would otherwise be punished by per-seat helpdesk pricing.

Pricing signal: there is a genuinely usable free plan (2 agents, 100 contact profiles). The Mini plan is $45 per month per workspace (4 agents included, then $10 per extra agent), Essentials is $95 per month (10 agents, plus the omnichannel inbox, AI chatbot, and automation builder), and Plus is $295 per month (20+ agents, ticketing, white labelling, 100+ integrations). AI usage is metered as credits inside each plan, so heavy chatbot use is a real cost line to watch, not a flat extra.

## Avoid If

Larger or regulated support operations that need granular role-based access, detailed SLA and routing reporting, or a long enterprise track record. Crisp's permission model is the clearest limit: agents are either Owners (full administrative power) or Members (restricted), with no custom roles between them. You can toggle a single "prevent non-owner operators from removing data" setting, but that is the extent of the guardrail. The omnichannel inbox, ticketing, and deeper automation also live behind the Essentials and Plus tiers, so the cheap plans are thinner than the feature list suggests.

Setup burden is low — drop in a widget, connect your channels — but lock-in deserves attention. Contacts export to CSV and the REST API reaches conversations and CRM data, yet there is no one-click full-account archive and no documented restore for deleted conversations. Test an export of real conversation history, including attachments, before you treat Crisp as your system of record.

## Agent Fit

Delegatable actions: Crisp ships a native MCP server that uses the same token and access-control scopes as its REST API, so an agent can retrieve and act on inbox and CRM data within the scopes you grant. Concretely, an agent can triage and tag incoming conversations and route them to the right inbox, and draft suggested replies or enrich contact profiles from approved data — keep these as suggestions or internal-only actions rather than auto-sent customer messages.

Human approval trigger: require a person before an agent sends a customer-facing reply, resolves or deletes a conversation, or edits a published help-centre article. Customer replies are the blast radius here; a wrong automated message goes straight to a real person.

Audit and recovery: scope the agent's API or MCP token narrowly to the routes it needs — for read-only triage the MCP server needs only `website:conversation:read` and `website:people:read`, so do not grant write scopes until you trust the workflow. Enable "prevent non-owner operators from removing data" (Settings → Workspace Settings → Operators and Teams) so a runaway agent cannot purge contacts or conversations, and after a questionable run review recent conversation changes and revoke the token. Note that detailed change history and deleted-data recovery are not strongly documented, so prevention matters more than rollback.

Agent readiness verdict: adequate, and unusually agent-aware for the category thanks to the first-party MCP server and scoped tokens. It stops short of strong because audit trails, recovery guarantees, and permission granularity are thin — fine for assisted triage and drafting, not yet for unattended customer replies.

## GDPR And Data Handling

- **Vendor jurisdiction:** France. Crisp IM is a French company registered in Nantes (RCS Nantes 833 085 806), so the vendor sits squarely inside the EU and GDPR.
- **EU data region:** all customer data is hosted in the EU — messaging core in Amsterdam (Netherlands) and plugin infrastructure in Frankfurt (Germany), both on DigitalOcean's EU entity. Relay servers outside the EU exist for latency but, per Crisp, store only connection logs, not message data.
- **DPA:** available self-service. You can retrieve and sign it from the dashboard under Settings → Workspace Settings → Data, Limits & Legal → Contract Agreements, which is better than the "by request" posture of many vendors.
- **Subprocessor list:** the public GDPR-status page names Cloudflare, DigitalOcean, and Stripe (Stripe for card data only), but the maintained, authoritative list lives inside the DPA rather than on a versioned subprocessor page — read the DPA to get the current set and watch for changes.
- **Most important diligence action:** open and read the DPA in your workspace to confirm the current subprocessor list and the connection-log relay arrangement, and verify a real conversation export (including attachments) before relying on Crisp as your record of customer interactions.

This is not legal advice and does not certify GDPR compliance. EU hosting and a self-service DPA are strong signals, but you remain the controller and must still document your processing and run your own diligence.

## Alternatives

- [Chatwoot](/tools/chatwoot/) — an open-source, self-hostable shared inbox and live chat if you want full data control and to avoid cloud lock-in, at the cost of running and patching it yourself.
- [Zendesk](/tools/zendesk/) — the mature enterprise helpdesk if you need granular roles, deep ticketing, and reporting that Crisp does not match, accepting higher per-seat cost and a US vendor.
- [Intercom](/tools/intercom/) — a heavier messaging and support platform with broader AI and product-tour features if budget allows, again per-seat and US-based.
- See the [scoring methodology](/methodology/) behind these judgments.
