---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_sogo
layout: layouts/article.njk
eyebrow: Tool Profile
title: SOGo
summary: A mature open-source groupware server for European teams that want EU-controlled mail, calendar, and contacts on standards-based protocols and can own the operational work of running it.
best_for: Teams that want EU-controlled, self-hosted mail, calendar, and contacts on open standards and have operational capacity to run a mail stack.
avoid_if: Teams that want a polished managed office suite and have no one to own mail-server operations, patching, and restore testing.
permalink: false
source_ids:
  - source_sogo_overview_2026_06
seo:
  primary_query: SOGo groupware for small business
  secondary_queries:
    - SOGo self hosted email calendar
    - SOGo open source groupware review
    - SOGo GDPR EU hosting
  search_intent: comparison
  target_question: Is SOGo a good email and calendar tool for European SMBs?
  direct_answer: >-
    SOGo fits European teams that want EU-controlled mail, calendar, and contacts
    on open standards and have the operations capacity to run a mail stack. It is
    GPL-2.0-or-later open source, maintained by Alinto in France, and speaks IMAP,
    CalDAV, CardDAV, and ActiveSync, so lock-in is low. Avoid it if no one can own
    hosting, patching, backups, and restore testing.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    SOGo is a mature, standards-based open-source groupware server maintained by
    the French company Alinto; it gives European SMBs EU-controlled mail, calendar,
    and contacts with low lock-in, but running a mail stack is real operational work.
  follow_up_questions:
    - What is SOGo best for?
    - Who maintains SOGo and where are they based?
    - How portable is data out of SOGo?
    - What should a European SMB verify before using SOGo with personal data?
---

## Practical Take

SOGo is the right call for a European team that wants mail, calendar, and contacts it controls on open standards, and the wrong call for a team that wants a managed office suite without running infrastructure. It is open source under GPL-2.0-or-later, maintained by Alinto, a company based in Lyon, France, which took over stewardship from the Canadian firm Inverse in 2022. The standout fact is portability: SOGo speaks IMAP, CalDAV, CardDAV, GroupDAV, and ActiveSync, so your data is never trapped in a proprietary store.

## Short Answer

SOGo wins when you want EU-controlled groupware and have the ops capacity to run it. Self-hosting puts mail, calendars, and contacts on infrastructure you choose, in a region you decide, behind a French-maintained codebase — a genuine jurisdiction and data-residency plus. It bites when nobody owns the mail stack. Running mail is real operational work: spam filtering, deliverability, DNS records, TLS, patching, and backups are all on you. A French vendor and an open licence do not run the server for you.

## Best For

European SMBs and IT generalists who want self-hosted mail, calendar, and contacts under their own jurisdiction and data residency, and who can dedicate someone to operations. It is most useful when one person owns hosting, access reviews, upgrades, backups, and restore tests, and when standards-based client support (Outlook, Apple Mail, Thunderbird, iPhone over ActiveSync/CalDAV/CardDAV) matters more than a single vendor-polished UI.

Pricing signal: the software is free under GPL-2.0-or-later — no seats, no per-mailbox metering. Your real cost is operations: hosting, mail infrastructure, monitoring, backup storage, and admin time. Alinto sells paid support and a hosted version (SOGomail) if you want a contracting party rather than full DIY.

## Avoid If

Teams that want a managed suite with vendor-run compliance paperwork, or that have no one accountable for a mail server. Unmanaged self-hosted mail is riskier than a well-governed hosted tool — a missed patch or a deliverability problem becomes your incident, at 2am. Avoid it for personal-data workflows until export, restore, and access boundaries have been tested.

Setup burden requires dedicated ownership: SOGo sits on top of a mail transport, an LDAP or database backend, and a web server, and that whole stack needs patching. The non-obvious trade-off is that the mail-ops burden, not the SOGo software, is the real cost — the groupware layer is the easy part. Lock-in, by contrast, is low: because everything runs on open standards, migrating mailboxes, calendars, and contacts to another server is a standards exercise, not a proprietary export.

## Agent Fit

Delegatable actions: an agent can provision or update calendar events and contact records over CalDAV and CardDAV, and triage or label incoming mail over IMAP, when credentials, scope, and destinations are tightly constrained. Keep early automation in draft, queue, or review mode rather than direct production writes.

Human approval trigger: require human approval before sending mail on a user's behalf, deleting mailboxes or address books, or changing account and access settings. That boundary keeps SOGo useful for acceleration without letting an agent create a silent, customer-visible incident.

Audit and recovery: after a bad run, review mail and access logs, check changed calendar and contact records over the DAV surfaces, and confirm backend database and mail-store state. Restore from a tested backup where records were corrupted, then narrow the agent's permissions before re-enabling the workflow.

Agent readiness verdict: adequate for technical agent use — CalDAV, CardDAV, GroupDAV, IMAP, and ActiveSync give stable, scriptable action surfaces — but there is no managed agent platform, so governance, logging, and rollback depend entirely on how you operate the deployment.

## GDPR And Data Handling

- **Vendor jurisdiction:** Alinto, a French company headquartered in Lyon, maintains SOGo. The codebase is open source, so if you buy hosting or support from a third party, that provider is a separate contracting entity to vet.
- **EU data region:** buyer-controlled when self-hosted — you choose the infrastructure and region. If you use Alinto's hosted SOGomail or another host, confirm the region with that provider on the plan.
- **DPA:** not found and not applicable to pure self-hosting — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting or support provider you use.
- **Subprocessor list:** not found, for the same reason; the self-hosted project operates no cloud subprocessors. Confirm subprocessors with any host or support vendor.
- **Most important diligence action:** decide and document the hosting model, data region, backup location, and a tested restore procedure, and name who owns security patching, before putting personal data through the server.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you the controller, so backups, patching, and access reviews are your responsibility.

## Alternatives

- Consider Alinto's hosted SOGomail or a managed mail provider when admin capacity, not control, is the real bottleneck.
- Consider a lighter self-hosted option when you only need calendars and contacts and not full webmail.
- See the [scoring methodology](/methodology/) behind these judgments.
