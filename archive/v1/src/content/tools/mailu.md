---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_mailu
layout: layouts/article.njk
eyebrow: Tool Profile
title: Mailu
summary: An open-source, Docker-based mail server for technical teams that want EU-controlled email, assessed through control, deliverability, recovery, and agent-governance trade-offs.
best_for: Technical European SMBs that can run and maintain their own mail stack and want full control over where email lives.
avoid_if: Teams without the capacity to own deliverability, patching, and restore testing for a production mail server.
permalink: false
source_ids:
  - source_mailu_overview_2026_06
seo:
  primary_query: Mailu self-hosted email
  secondary_queries:
    - Mailu mail server review
    - Mailu open source email
    - Mailu for small business
  search_intent: comparison
  target_question: Is Mailu a good self-hosted email tool for European SMBs?
  direct_answer: >-
    Mailu is a good fit for technical European SMBs that want a self-hosted, EU-controlled mail server and can own the operations. It is a community open-source project under the MIT license, deployed with Docker Compose or Kubernetes, with no managed cloud and no vendor. The catch is real: running mail, deliverability, and patching is ongoing work, and there is no vendor to call.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Mailu is a free, MIT-licensed, Docker-based mail server you run yourself, so EU data residency is your choice, but you own deliverability, patching, backups, and recovery, and there is no commercial vendor or DPA.
  follow_up_questions:
    - What is Mailu best for?
    - Is Mailu self-hostable and good for European SMBs?
    - How hard is Mailu to run and keep deliverable?
    - What should a buyer verify before using Mailu with personal data?
---

## Practical Take

Mailu is the right call for a technical European SMB that wants its own mail server and is willing to operate it, and the wrong call for a team that just wants email to work without thinking about it. It is a community open-source project — a set of Docker images under the MIT license — with no commercial vendor, no managed cloud, and no support desk. You deploy it with Docker Compose or Kubernetes, so where the mail lives is your decision, not a provider's. That control is the whole point, and it is also the whole cost.

## Short Answer

Mailu wins when a technical team wants a single, self-contained mail server it fully controls: IMAP and SMTP, webmail, antispam, DKIM, and an admin interface, all in FOSS components with no tracker and no proprietary groupware bolted on. It bites when nobody on the team can own a production mail server. Running mail is one of the harder things to self-host well — deliverability, blocklist reputation, DNS records, and security patching are continuous work, and a misconfigured server quietly lands in spam folders before anyone notices.

## Best For

Technical SMBs and IT generalists who want EU-controlled email on infrastructure they own, and who can put one accountable person on the deployment. It is most useful when that person owns where the server is hosted, who has access, how mailbox data and configuration are backed up, and who watches deliverability and patches.

Pricing signal: the software is free under the MIT license. There are no seats, tiers, or per-mailbox fees. Your real cost is a server, the IP reputation work, and the operating time — budget for hosting, backup storage, monitoring, patching, and the admin hours to keep deliverability healthy. The cash cost is low; the operational cost is not.

## Avoid If

Teams without the capacity to own a mail server end to end. There is no vendor to call, no SLA, and no DPA to sign, because there is no company behind Mailu — it is maintained by a team of trusted community contributors. Avoid it if you need vendor-managed compliance paperwork or guaranteed deliverability, and avoid running it on a fresh cloud IP with a poor sending reputation unless you are ready to warm it up and monitor blocklists.

Setup burden requires dedicated ownership: stand up the Docker stack, configure DNS (SPF, DKIM, DMARC, reverse DNS), secure the admin interface, and keep the images updated. Lock-in is low: mailbox contents are portable over standard IMAP, configuration is plain `mailu.env` and Docker volumes, and the admin API can recreate domains, users, and aliases. The non-obvious trade-off is that low lock-in does not lower the ongoing operational load — leaving Mailu is easy, but staying healthy on it is the work.

## Agent Fit

Delegatable actions: through the RESTful admin API (token-authenticated, with a Swagger spec), an agent can provision a mailbox and aliases when a new hire is added to an HR record, and reconcile the domain's user and alias list against a source-of-truth directory, when inputs and the API token are tightly scoped. Keep these as proposed changes or run them against a staging instance before touching production.

Human approval trigger: require human approval before deleting a mailbox or domain, and before any change to DNS or DKIM keys — a wrong move there breaks mail delivery for everyone on the domain. The admin API token is effectively full-admin, so treat it as a privileged credential, not a routine integration key.

Audit and recovery: after a bad run, check the mail logs and admin changes, compare the current domain, user, and alias list against the directory, and verify deliverability did not regress. Recovery is buyer-operated: restore the affected Docker volumes from a tested snapshot, then narrow the token's blast radius before re-enabling the workflow.

Agent readiness verdict: limited. The admin API gives a stable surface for provisioning, but there are no per-scope permissions, no native webhooks for mail events, and no managed rollback — agent use is workable for account administration only with careful token control and tested backups.

## GDPR And Data Handling

- **Vendor jurisdiction:** there is no commercial vendor. Mailu is a community open-source project maintained by a team of contributors, so there is no company HQ or controlling jurisdiction to assess. If you contract hosting or third-party support, that provider becomes the entity to vet.
- **EU data region:** entirely buyer-controlled. Because Mailu is self-host only with no vendor cloud, EU residency is whatever your deployment chooses — a server in the EU keeps the mail in the EU.
- **DPA:** not found, and not applicable to the project itself. Self-hosting makes you both controller and processor, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason — the project operates no cloud subprocessors. Confirm subprocessors with your hosting provider.
- **Most important diligence action:** decide and document where the server runs, your backup and restore procedure, and who owns security patching before you put real mailboxes on it.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts data residency and access in your hands, but it also makes you the controller, so backups, patching, blocklist monitoring, and access reviews are your responsibility.

## Alternatives

- [Node-RED](/tools/node-red/) — not a mail server, but the same self-hosted, you-own-the-ops trade-off if you are weighing how much infrastructure your team can realistically run.
- Consider a managed EU email provider when admin capacity, deliverability, or a signed DPA matter more than full control.
- See the [scoring methodology](/methodology/) behind these judgments.
