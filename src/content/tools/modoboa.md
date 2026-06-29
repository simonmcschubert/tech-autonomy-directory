---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_modoboa
layout: layouts/article.njk
eyebrow: Tool Profile
title: Modoboa
summary: An open-source, self-hosted mail platform from a French project, with a friendly admin UI and an automated installer, assessed through control, privacy, recovery, and agent-governance trade-offs.
best_for: Technical SMBs that want to run their own mail domains with a usable admin UI and EU-controlled data.
avoid_if: Teams that want low-risk hosted email and no responsibility for deliverability or patching.
permalink: false
source_ids:
  - source_modoboa_overview_2026_06
seo:
  primary_query: Modoboa self-hosted email review
  secondary_queries:
    - Modoboa open source mail server review
    - Modoboa for small business
    - Modoboa self hosted email Europe
  search_intent: comparison
  target_question: Is Modoboa a good self-hosted email tool for European SMBs?
  direct_answer: >-
    Modoboa is a strong self-hosted mail platform for technical European SMBs that want EU-controlled email with a friendly admin UI. It is an ISC-licensed Python/Django project from a French team, with an automated installer and a REST API. Avoid it if no one will own deliverability, patching, and backups, because running mail is real, ongoing ops work.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Modoboa is an open-source, self-hosted mail platform from a French project; it gives EU-controlled email and a usable admin UI, but the buyer owns deliverability, patching, backups, and recovery.
  follow_up_questions:
    - What is Modoboa best for?
    - Is Modoboa self-hostable and suitable for European SMBs?
    - Who is behind Modoboa and where are they based?
    - How portable is data out of Modoboa?
    - What should a buyer verify before using Modoboa with personal data?
---

## Practical Take

Modoboa is the right call for a technical European SMB that wants to own its mail server without hand-editing Postfix and Dovecot config all day, and the wrong call for a team that just wants a mailbox to appear. It is an [ISC-licensed](https://github.com/modoboa/modoboa) project created by Antoine Nguyen, built on Python/Django with a Vue admin interface, and published by a French entity (NGYNLABS EURL in Nantes). There is no managed cloud from the project itself: you run it, so EU data residency is your decision, not a vendor's.

## Short Answer

Modoboa wins when a competent operator wants self-hosted email, webmail, calendar, and contacts behind a clean admin panel, with an installer that handles most of the standard Postfix/Dovecot/DKIM wiring in one pass. It bites when nobody on the team wants to own a mail server. Email is the unglamorous part of self-hosting: deliverability, IP reputation, DNS records, and spam filtering all need attention, and a French open-source project with a friendly UI does not make those problems disappear. The community is niche rather than large, so you lean on documentation and paid support more than on a crowded forum.

## Best For

Technical SMBs and IT generalists that want EU-controlled mail for their own domains and can run a small Linux server. It is most attractive when one person owns hosting, DNS, patching, backups, and restore tests, and when keeping mail data inside an EU-controlled environment is a real requirement rather than a preference. The French project origin is a genuine sovereignty signal here: the contracting entity for support sits in France, not in a US jurisdiction.

Pricing signal: the software is free under the ISC license, with no seats or per-mailbox metering. Your real cost is hosting plus operating time. The project sells optional professional services through its commercial side — one-off installation or upgrade work starts around €150, issue-specific help around €120, and yearly maintenance is quoted on request. That makes the cash cost low and the operational cost honest.

## Avoid If

Teams that want low-risk hosted email and someone else to answer for deliverability. If a Microsoft 365 or a French provider like Infomaniak mailbox would do the job, self-hosting adds risk without adding value. Also avoid it when no one is clearly accountable for security updates, blocklist monitoring, and restore testing; an unmaintained mail server is worse than a boring SaaS one, because a reputation problem can quietly break outbound mail for the whole company.

Setup burden needs admin ownership. The installer is genuinely helpful and does most of the work quickly, but DNS, reverse DNS, and ongoing patching are still on you. The non-obvious trade-off: the smaller community means fewer people have hit your exact edge case, so plan to read source, file issues, or buy support rather than expecting a stranger to have answered already.

## Agent Fit

Delegatable actions: through the [REST API](https://modoboa.readthedocs.io/en/latest/rest_api.html), an agent can provision mailboxes and aliases for new staff from an onboarding record, and reconcile alias or forwarding lists against an authoritative directory. Keep those flows scoped to specific domains and prefer validation-only or queued runs before live writes.

Human approval trigger: require approval before deleting a mailbox, changing domain-level admins, or editing DNS and mail-routing settings. Those actions have a large blast radius — a wrong delete loses mail, a wrong DNS change can break delivery for everyone.

Audit and recovery: after a bad run, review the admin change history and mail logs, identify the accounts or aliases that were created or removed, and restore affected mailboxes from a tested backup. Then narrow the API token's scope before re-enabling the workflow. Modoboa's token API access can be switched off entirely in Settings, which is a useful kill switch.

Agent readiness verdict: adequate for technical agent use. The documented REST API with token auth exposes account, alias, and domain endpoints, but there is no MCP support or natural-language layer, and governance, logging, and rollback depend entirely on how you run the instance.

## GDPR And Data Handling

- **Vendor jurisdiction:** French. The project was created by Antoine Nguyen and modoboa.org is published by NGYNLABS EURL (RCS 799 278 510) in Nantes; support and the commercial Modoboa offering run through the same French operation.
- **EU data region:** buyer-controlled. Because Modoboa is self-hosted with no project-operated cloud, EU residency is whatever your deployment chooses; a French host such as Scaleway or OVH keeps it inside the EU.
- **DPA:** not found for the self-hosted product, and not applicable to it — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting provider or from the Modoboa team if you buy hosted support that touches your data.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors for your mail. Confirm subprocessors with your hosting provider.
- **Most important diligence action:** decide and document the hosting region, backup location, export/restore test, and who owns security patching and blocklist monitoring before you put real mail through it.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller and processor, so backups, patching, and access reviews are your responsibility.

## Alternatives

- Consider a managed mailbox from a European provider such as Infomaniak or Mailbox.org when admin capacity, not data location, is the real bottleneck.
- Consider a simpler self-hosted stack (or Mailcow) when you want container-based deployment and a different admin model.
- See the [scoring methodology](/methodology/) behind these judgments.
