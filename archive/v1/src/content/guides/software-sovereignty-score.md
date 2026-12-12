---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
  - source_edpb_transfer_tools_recommendations_2026_06
  - source_enisa_sme_cybersecurity_guide_2026_06
layout: layouts/article.njk
eyebrow: Methodology
title: How We Score Software Sovereignty Fit
summary: Our software sovereignty score rates how much practical control a European SMB keeps over a tool — across jurisdiction, privacy evidence, data residency, export, lock-in, recovery, and automation governance — weighed against the operating burden of that control.
permalink: /guides/software-sovereignty-score/
seo:
  primary_query: software sovereignty score
  secondary_queries:
    - how to measure software sovereignty
    - software sovereignty rating
    - sovereignty score SMB software
  search_intent: how_to
  target_question: How do you score how sovereign a piece of business software is?
  direct_answer: >-
    Our software sovereignty score rates how much practical control a European
    SMB keeps over a tool across seven signals: vendor jurisdiction, privacy
    evidence, data residency, export depth, lock-in risk, recovery, and
    automation governance. It is weighted against operating burden, so a tool is
    "sovereign enough" only when the control it offers matches the team's risk
    and maintenance capacity — not when it scores highest on any single signal.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    The software sovereignty score measures practical control, not ideology:
    who governs the service, where data flows, how you leave, how you recover,
    and how safely automation can act — minus the operating cost of that control.
  follow_up_questions:
    - What signals make up the sovereignty score?
    - Is open source automatically more sovereign?
    - Why is operating burden part of the score?
---

## What The Sovereignty Score Measures

The software sovereignty score answers one practical question for a European SMB: **how much control would your team actually keep if this tool became central to the business — and what does keeping that control cost to operate?**

It is a decision aid, not a certification. A high score does not certify that a tool is GDPR-compliant, secure, or legally suitable for your use; those depend on how you configure and run it. The score reflects evidence and editorial judgment about control, weighed against the burden of exercising it.

Sovereignty here means practical control over four things: who governs the service, where your data goes, whether you can leave, and whether you can recover from a mistake. A tool is **sovereign enough** when those controls match the team's risk level and maintenance capacity — not when it wins on any single dimension.

## The Seven Signals We Score

We read each tool across seven control signals. Each draws on the structured data in the tool's scorecard and source records, with a review date attached.

| Signal | What it asks | Strong evidence looks like |
|---|---|---|
| Vendor jurisdiction | Who legally controls the service, and where? | A named legal home, ownership, and a real EU entity to contract with. |
| Privacy evidence | Is the privacy posture documented, not asserted? | A current, signable DPA and a named, dated subprocessor list. |
| Data residency | Where is data stored and processed, including backups and logs? | EU hosting that covers primary storage, backups, support, and logs — not just the marketing claim. |
| Export depth | Can you get your data and workflows back out? | Open, documented formats for records, files, history, and configuration. |
| Lock-in risk | How expensive is it to leave? | Stable APIs, portable workflow configs, and few proprietary dependencies. |
| Recovery | Can you reverse a bad change or restore after loss? | Version history, undo, tested backups, and clear deletion handling. |
| Automation governance | Can agents and automations act inside a narrow, recoverable scope? | Scoped permissions, audit logs, approval points, and rollback. |

Two of these signals are routinely confused and we keep them separate. **Vendor jurisdiction is not data residency.** An EU-hosted service can still be operated by a vendor under a non-EU jurisdiction, and an EU vendor can store data outside the EU. We score them independently and explain the gap when it matters. For the full version of these checks, see the [software sovereignty checklist](/guides/software-sovereignty-checklist-smb/) and [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/).

## Why Operating Burden Is Part Of The Score

The non-obvious part of our scoring is that **more control is not automatically a higher score.** Control has a running cost: self-hosting, patching, backups, upgrades, admin skill, and security ownership. A tool that hands you total control but that nobody on the team can operate is not sovereign in any useful sense — it is a future outage with your data inside it.

So we weigh each tool's control signals against its operating burden — the complexity and maintenance load it imposes. A self-hostable, open-source platform earns strong control signals but is marked down on burden if running it responsibly needs skills the team does not have. A well-governed managed service can be the more sovereign-enough choice for a team with no operator, because control you cannot exercise is not control.

This is why our overall directory rating is never a simple sum. A tool strong on action but weak on governance or recovery is marked down, because capability without oversight is the failure mode we most want a small team to avoid.

## How We Treat Open Source And Self-Hosting

Open source, self-hosting, EU headquarters, and EU hosting are **useful signals, not automatic wins.** They expand the control options available to a team that can use them. They do not, on their own, make a tool sovereign enough.

- Open source improves auditability and exit options, but an unmaintained project or a thin contributor base is its own dependency risk.
- Self-hosting gives buyer-controlled residency and the strongest portability, but transfers backup, patching, and security ownership to the team.
- An EU vendor changes who you contract with and where disputes land, but you still read the DPA and subprocessor list.

We score what the team can actually exercise, not the ideology of the deployment model.

## What The Score Does Not Claim

- It is **not** legal advice, a GDPR compliance certification, or a security audit.
- It does **not** treat native AI features as agent readiness. Agent readiness depends on data quality, action surfaces, approval boundaries, auditability, and recovery — see [AI features vs agent readiness](/guides/ai-features-vs-agent-readiness/).
- It does **not** reward geography alone. "European" is a signal we weigh, not a verdict.
- It reflects evidence as of the stated review date. Vendor terms, hosting regions, and pricing change, so we date every claim and ask buyers to re-confirm the highest-stakes ones.

## How To Use The Score In A Buying Decision

Read the score as a shortlist filter, then do your own diligence on the two or three tools that survive:

1. Start with the signals that gate acceptability for your use — usually jurisdiction, privacy evidence, and export depth.
2. Weigh the operating-burden mark against who on your team would actually run the tool.
3. Confirm the highest-stakes claims yourself before signing: active data region, DPA, subprocessor list, and export format.
4. Decide the automation boundary before turning agents on: what they may read, write, send, and delete, and where a human must approve.

A tool is sovereign enough for you when the surviving controls match your risk and capacity — documented, not assumed.

## Related Questions

### What signals make up the sovereignty score?

Seven: vendor jurisdiction, privacy evidence, data residency, export depth, lock-in risk, recovery, and automation governance — each weighed against the tool's operating burden.

### Is open source automatically more sovereign?

No. Open source and self-hosting expand control options and exit paths, but they transfer maintenance, backup, and security ownership to your team. They raise the score only when the team can actually operate them; otherwise the operating-burden mark pulls the rating back down.

### Why is operating burden part of the score?

Because control you cannot exercise is not control. A platform that demands skills the team lacks becomes an outage risk, so we weigh every control signal against the maintenance load it imposes.

## Related Pages

- [Software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/) — the full diligence checklist behind the score.
- [Data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/) — the distinction the score keeps separate.
- [Digital sovereignty software stack for European SMBs](/guides/digital-sovereignty-software-stack-smb/) — the score applied across a full stack.
- [Resilient SMB software stack checklist](/guides/resilient-software-stack-smb/) — export, backup, and recovery in practice.
- [Scoring methodology](/methodology/) — the per-dimension notes the score draws on.
