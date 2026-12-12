---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_enisa_sme_cybersecurity_guide_2026_06
  - source_edpb_transfer_tools_recommendations_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
layout: layouts/article.njk
eyebrow: Guide
title: "Managed Cloud vs Self-Hosted Software: Which Should A European SMB Choose?"
summary: A decisive guide to three deployment models for European SMBs — managed cloud, self-hosted, and the underrated managed-hosting middle path — decided by who owns operations, cost reality, and vendor jurisdiction.
permalink: /guides/managed-cloud-vs-self-hosted-software/
seo:
  primary_query: managed cloud vs self-hosted software
  secondary_queries:
    - SaaS vs self-hosted for small business
    - cloud vs on-premise SMB
    - self-hosted vs managed hosting
  search_intent: comparison
  target_question: Should a European SMB use managed cloud software or self-host it?
  direct_answer: >-
    Managed cloud is the right default for most small teams, because someone
    else runs patching, backups, and uptime. Self-hosting wins only when you
    have real ops capacity plus a concrete control, cost, or data reason.
    Managed hosting — a provider running the open-source app for you — splits
    the difference and is often the best European SMB answer.
  schema_type: Article
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    There are three deployment models, not two: managed cloud (the vendor runs
    everything), self-hosted (you run it), and managed hosting (a provider runs
    the open-source app for you). Managed cloud is the sensible default for
    small teams; self-hosting wins only with real operations capacity and a
    specific reason. The real risk with managed cloud is usually vendor
    jurisdiction and international transfers, not weak encryption.
  follow_up_questions:
    - Is self-hosted software cheaper than managed cloud?
    - Is managed cloud less private than self-hosting?
    - What is managed hosting and when should an SMB use it?
---

## Short Answer

For most European SMBs, managed cloud is the right default: someone else runs the patching, backups, and uptime that a small team rarely has spare hands for. Self-hosting wins only when you have genuine operations capacity plus a concrete reason — control, cost at scale, or data location. Managed hosting, where a provider runs the open-source app for you, is the underrated middle path and often the best answer.

| Your situation | Recommended model | Why |
|---|---|---|
| No one owns servers; you want it to just work | Managed cloud | The vendor carries patching, backups, and uptime you cannot staff. |
| You need control but have no ops team | Managed hosting | Most of the control of self-hosting, far less of the operations burden. |
| You have a developer or sysadmin and a hard control/cost reason | Self-hosted | You own residency and economics, and you can actually run it safely. |
| Data must sit on infrastructure you fully control | Self-hosted or EU managed hosting | Residency becomes your decision, not a region you confirm with a vendor. |
| Cost scales painfully with users on a subscription | Managed hosting or self-hosted | Human-time plus infrastructure can beat per-seat billing at volume. |
| Vendor jurisdiction and transfers are the main worry | EU managed hosting or self-hosted | Keeps both the data and the legal home inside the EU. |

The deciding question is not "cloud or not" — it is who pays the operating cost of control, and whether you have anyone to pay it. This is operational guidance, not legal advice.

## The Three Models, Briefly

Most decisions are framed as two options. There are three.

| Model | Who runs it | What you own |
|---|---|---|
| Managed cloud (SaaS) | The vendor runs everything | Your data and configuration; nothing operational. |
| Managed hosting | A provider runs the open-source app for you | The app and data; the provider carries the servers. |
| Self-hosted | You run it on your own infrastructure | Everything — the app, the servers, patching, backups, uptime. |

Managed hosting is the model people forget. A European provider runs an open-source application — Nextcloud, a wiki, a CRM — on infrastructure they operate, in a region they document, and hand you the keys to the app. You get the control story of open source without becoming a part-time sysadmin. Keep this model in the room; it changes most SMB answers.

## When Managed Cloud Wins

Managed cloud is the default for a reason. For a team of five to fifty with no dedicated IT, it removes the part of software ownership that quietly hurts small teams: the day-two operations.

Choose managed cloud when:

- No one on the team can or should be responsible for servers, security patching, or uptime.
- You need the tool working this week, not after a deployment project.
- The subscription is predictable and does not scale painfully with your headcount.
- You are willing to complete vendor diligence — DPA, subprocessors, data region, transfers — rather than owning the stack.

ENISA's guidance for small businesses puts patching, backups, and access control among the core security duties every organisation carries. Managed cloud does not remove those duties — it moves the technical execution to a vendor while you keep the policy and configuration. For a team without an operator, that trade is usually the safer one: a professionally run hosted service beats a neglected server you forgot to update.

Avoid managed cloud as a reflex when the vendor's jurisdiction or transfer posture is a genuine problem for your data — that is the section below.

## When Self-Hosting Wins

Self-hosting wins in a narrow, real band: you have operations capacity, and you have a specific reason. Both conditions, not one.

Choose self-hosting when:

- You have a developer or sysadmin who will own upgrades, security patching, backups, and uptime — as an ongoing job, not a weekend.
- You have a concrete driver: data must sit on infrastructure you control, subscription cost has become punishing at your scale, or you need customisation the SaaS version forbids.
- You can test your backups by actually restoring them, not just taking them.

Here is the trap. "Self-hosted is more private" is only true if you can secure and patch it. An unpatched self-hosted instance is less private and less secure than a well-run managed service, not more — the control is theoretical until someone maintains it. ENISA's emphasis on patching and tested backups is exactly the workload that shifts onto you the moment you self-host. If no one will own that work, self-hosting is the wrong choice even when the sovereignty story sounds appealing.

## The Middle Path: Managed Hosting

For a European SMB that wants control without an ops team, managed hosting is frequently the best answer — and the one most comparisons skip.

A managed-hosting provider runs an open-source application for you: they operate the servers, apply updates, take backups, and keep it available, while you own the data and the application configuration. You keep the portability and low lock-in of open source — standard export formats, no proprietary platform to escape — without personally carrying the patching and uptime burden that sinks so many self-hosted projects.

The trade-offs are real and worth naming. You depend on the hosting provider's competence and their own security posture, so their DPA, subprocessors, and documented region matter just as much as a SaaS vendor's would. Managed hosting can cost more than a bare server you run yourself, because you are paying for the operations you chose not to do. And you should confirm what the provider actually manages — updates and backups, or just the raw infrastructure — before you assume the burden is off your plate.

For teams that want data residency and an EU provider without hiring a sysadmin, this middle path gives most of the control at a fraction of the operations cost. It deserves a place on the shortlist next to managed cloud.

## Jurisdiction, Data Residency, And Transfers

This is the part most cloud-versus-self-hosted arguments get wrong. The real risk of managed cloud for a European SMB is usually not weak encryption — reputable vendors encrypt data well. The risk is jurisdiction: which legal system the vendor answers to, and whether your data crosses a border to get there.

Data residency and vendor jurisdiction are not the same thing, and treating them as one is the most common mistake we see. Data residency is where your data physically sits. Vendor jurisdiction is the vendor's legal home — the laws and government access powers it is subject to. A US-headquartered provider can offer an EU data region and still remain subject to US jurisdiction, which can mean lawful access requests reach data that never left Frankfurt. An EU data region reduces some risk; it does not by itself change the vendor's legal home.

When personal data moves outside the EU — or is accessible from outside it — the EDPB's recommendations on supplementary measures for transfer tools frame this as diligence you must perform: assess the transfer, the receiving jurisdiction's laws, and whether extra safeguards are needed on top of the transfer mechanism. Managed US-cloud is where this bites hardest, because the transfer or access can be invisible in day-to-day use.

The models also differ in who is legally who. Under the EDPB's guidelines on controller and processor concepts, you as the buyer are typically the controller — you decide why and how personal data is processed — while a SaaS or hosting vendor is usually a processor acting on your instructions. That framing holds across all three models, but the diligence weight shifts: with managed cloud you lean on the vendor's contracts and transfer safeguards; with self-hosting you take on the technical controls yourself; with EU managed hosting you keep both the residency and the jurisdiction inside the EU while still relying on a processor for the servers. None of this is a compliance certificate — it is the diligence to do, and where legal review still applies. For the full distinction, read the guide on [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/).

## The Verdict

Default to managed cloud. For most small European teams with no one to run servers, a professionally operated hosted service is the safer and cheaper choice, because it carries the patching, backups, and uptime you cannot reliably staff. Do the vendor diligence — DPA, subprocessors, data region, and above all transfers and jurisdiction — and treat data residency and vendor jurisdiction as two separate questions.

Self-host only when you have both real operations capacity and a concrete control, cost, or data reason. Without an operator, self-hosting is less sovereign in practice than a well-run cloud service, not more.

And do not forget the middle. Managed hosting — a European provider running the open-source app for you — gives most of the control of self-hosting with far less of the burden, and it is the right answer more often than the two-way framing suggests. Pick by who will pay the operating cost of control, then match the model to the honest answer. This is operational guidance, not legal advice.

## Related Pages

- Decide whether you have the capacity to self-host with the guide on [when a European SMB should self-host software](/guides/when-should-smb-self-host-software/).
- Vet an open-source option before you commit with the [open source business software checklist](/guides/open-source-business-software-checklist/).
- Understand the sovereignty core with [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/).
- Place the deployment choice inside broader diligence with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
- Browse EU-friendly options in the [infrastructure and hosting category](/categories/infrastructure-hosting/).
- For a workspace you can self-host or have managed for you, review [Nextcloud](/tools/nextcloud/).
