---
status: online
content_type: category_guide
tags:
  - categoryContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
  - source_edpb_transfer_tools_recommendations_2026_06
  - source_mailcow_overview_2026_06
  - source_mailu_overview_2026_06
  - source_modoboa_overview_2026_06
  - source_iredmail_overview_2026_06
  - source_sogo_overview_2026_06
  - source_radicale_overview_2026_06
category_id: category_email_calendar_contacts
title: Self-Hosted Email, Calendar, and Contacts for European SMBs
summary: "Choose a mail and groupware stack by the deliverability and control you can sustain: jurisdiction, self-hosting burden, standards (IMAP, CalDAV, CardDAV), export, and recovery — email is unforgiving to run badly."
permalink: false
seo:
  primary_query: best self-hosted email server for business
  secondary_queries:
    - self-hosted mail server for small business
    - open source groupware
    - self-hosted CalDAV CardDAV server
    - EU email hosting alternative
  search_intent: best_tools
  target_question: Should a small European team self-host email, and which tool is best?
  direct_answer: >-
    For most European SMBs, mailcow or iRedMail are the best self-hosted mail
    stacks, with SOGo or Modoboa adding groupware. Self-hosting email gives full
    EU data control but demands real deliverability and security ownership, so
    many small teams are better off with managed EU mail and self-hosting only
    calendars and contacts via Radicale or DAViCal.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    Self-hosting email gives full control of your most sensitive communications,
    but email is unforgiving: deliverability, spam, and security are constant
    work. Pick a complete stack like mailcow or iRedMail only with an owner, and
    consider self-hosting just calendars and contacts if mail operations are too
    much.
  follow_up_questions:
    - Which self-hosted mail server is best for a small European team?
    - Is self-hosting email worth the deliverability risk?
    - How do I self-host only calendars and contacts?
    - What is the recovery plan if a self-hosted mail server fails?
---

## Short Answer

For European SMBs that genuinely want to self-host, the strongest complete stacks are [mailcow](/tools/mailcow/), a full-featured suite from a German vendor, and [iRedMail](/tools/iredmail/), an installer that stands up a standard mail server quickly. [Mailu](/tools/mailu/) is a good Docker-based option for technical teams. Add [SOGo](/tools/sogo/) or [Modoboa](/tools/modoboa/) when you want groupware — shared calendars, contacts, and a web client — on top of mail. [Roundcube](/tools/roundcube/) is the de-facto self-hosted webmail client. If full mail operations are more than your team can sustain, self-host only calendars and contacts with [Radicale](/tools/radicale/) or [DAViCal](/tools/davical/) over the open CalDAV and CardDAV standards, and keep mail with a managed EU provider.

This page is not legal advice. Email is the most sensitive and most unforgiving system to self-host: it carries your most personal communications and is judged constantly by deliverability, spam filtering, and security that never stop demanding attention. Self-hosting gives full EU data control and removes a vendor from the path, but it transfers real, ongoing operational risk to you. Treat the decision honestly against the capacity you have. The scores behind these picks come from the [directory methodology](/methodology/).

## Best Mail and Groupware By Sovereignty Trade-Off

| Buyer need | Best shortlist | Main control trade-off |
|---|---|---|
| Complete self-hosted mail suite | mailcow, iRedMail | Full EU control; you own deliverability, spam, and security forever. |
| Docker-based mail for technical teams | Mailu | Clean container deployment; same deliverability burden. |
| Mail plus groupware (calendar, contacts, web) | SOGo, Modoboa | Standards-based groupware under your control; more to operate. |
| Self-hosted webmail client | Roundcube | Mature, familiar webmail; pair with a mail server. |
| Only calendars and contacts, mail stays managed | Radicale, DAViCal | Low-burden CalDAV/CardDAV control without mail-server risk. |

## What Sovereignty Means In Mail and Groupware

For email, calendar, and contacts, sovereignty is whether you control communications data — but the operational reality is harsher here than anywhere else in the stack.

Check:

- Vendor jurisdiction for managed options, or a self-hosting path for full control.
- Standards support (IMAP, SMTP, CalDAV, CardDAV) so clients and data stay portable.
- Deliverability ownership: SPF, DKIM, DMARC, IP reputation, and blocklist monitoring are yours to run when self-hosting.
- Security ownership: a public-facing mail server is a constant target; patching and hardening are continuous.
- Export depth: standard mailbox formats and vCard/iCal exports so you can leave or migrate.
- Recovery: backups of mail stores and a tested restore, plus a plan for downtime since email outages are highly visible.

The goal is communications infrastructure that is sovereign enough for your risk level and operable by the team you actually have — for many SMBs that means self-hosting calendars and contacts while keeping mail managed.

## Recommended Starting Point

Start with [mailcow](/tools/mailcow/) or [iRedMail](/tools/iredmail/) if you are committed to self-hosting mail and have an operations owner. mailcow is a polished, German-built suite; iRedMail gets a standard server running fast. [Mailu](/tools/mailu/) suits Docker-native teams. Whichever you choose, the work that follows — SPF/DKIM/DMARC, reputation monitoring, spam tuning, and patching — is the actual job, and it does not stop.

Add [SOGo](/tools/sogo/) or [Modoboa](/tools/modoboa/) when you want groupware: shared calendars, contacts, and a web client on standards-based protocols. [Roundcube](/tools/roundcube/) covers webmail if you only need a client.

If that operational load is unrealistic — and for many small teams it is — self-host only the lower-risk pieces. [Radicale](/tools/radicale/) and [DAViCal](/tools/davical/) give you CalDAV/CardDAV control over calendars and contacts with a fraction of the burden, while mail stays with a managed EU provider that owns deliverability and security.

The non-obvious part: with email, the sovereignty win and the operational risk are the same coin. The thing that makes self-hosted mail private — that you run the whole path — is the thing that makes it fragile, because a reputation hit or misconfiguration can silently stop your mail being delivered. Calendars and contacts carry none of that deliverability risk, which is why splitting the decision is often the smart sovereign-enough move.

## Common Mistakes

Do not self-host mail without an owner. An unmonitored mail server drifts into blocklists and silently fails to deliver; if no one owns deliverability, use managed mail.

Do not ignore SPF, DKIM, and DMARC. Without correct authentication records your mail lands in spam, which is indistinguishable from being broken.

Do not skip backups and a restore test. Mail is often legally and operationally critical; losing it is among the most damaging failures in the stack.

Do not over-reach. Self-hosting calendars and contacts is low-risk; self-hosting mail is not. Match the ambition to the capacity.

## Decision Checklist

Before choosing a mail and groupware approach, answer:

- Which communications data will the system hold, and how critical is it?
- Does the team have an owner for deliverability, security, and patching?
- Does the stack speak standard protocols (IMAP, CalDAV, CardDAV) for portability?
- Are SPF, DKIM, and DMARC configured and monitored?
- Can you export mailboxes, calendars, and contacts in standard formats?
- Have you tested a restore, and do you have a plan for visible downtime?

If the team cannot answer these for mail, keep email managed and self-host only calendars and contacts.

## Related Guides

- [Software Sovereignty Checklist for European SMBs](/guides/software-sovereignty-checklist-smb/) — the diligence steps behind these picks.
- [Resilient Software Stack Checklist](/guides/resilient-software-stack-smb/) — backup, recovery, and downtime planning for communications.
- [Digital Sovereignty Software Stack for European SMBs](/guides/digital-sovereignty-software-stack-smb/) — where mail and groupware fit in the wider stack.
- See the [scoring methodology](/methodology/) behind these judgments.
