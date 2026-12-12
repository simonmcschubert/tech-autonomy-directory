---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
  - source_enisa_sme_cybersecurity_guide_2026_06
layout: layouts/article.njk
eyebrow: Checklist
title: Vendor Diligence Checklist For European SMB Software
summary: "Run this procurement checklist before signing a software vendor: identity and stability, privacy and data flows, security and access, portability and exit, resilience and support, and agent governance."
permalink: /guides/vendor-diligence-checklist-european-smb/
seo:
  primary_query: software vendor diligence checklist Europe
  secondary_queries:
    - vendor due diligence checklist SMB
    - SaaS procurement checklist Europe
    - how to evaluate a software vendor before signing
  search_intent: checklist
  target_question: What should a European SMB check about a software vendor before signing the contract?
  direct_answer: >-
    Before signing, a European SMB should verify the vendor's legal home and
    ownership, its DPA and dated subprocessor list, where data and backups
    actually live, SSO and audit logging, export depth and exit terms, backup
    and incident history, and what any automation or agent can do. A vendor is
    sovereign enough only when this evidence matches your risk and recovery
    capacity.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    Vendor diligence is evidence-gathering, not trust: confirm who controls the
    company, where your data flows, how access is secured, how you export and
    exit, how you recover, and what automations are allowed to do before the
    contract is signed.
  follow_up_questions:
    - What documents should a vendor provide before signing?
    - How do you check data residency for backups and logs, not just primary storage?
    - Which red flags should stop a vendor purchase?
---

## How To Use This Checklist

Run this before you sign or renew a vendor contract, not after the data is already inside the tool. It is the procurement-side companion to the [software sovereignty checklist](/guides/software-sovereignty-checklist-smb/): that page evaluates a category and your own stack, while this one evaluates a single vendor you are about to commit to. Each group asks for evidence — a document, a setting, a clause — rather than a marketing claim. This is diligence guidance, not legal advice, and a vendor's own compliance badge does not certify your use of the tool.

If you only have an hour, do Group 1 and Group 4: confirm who actually controls the company and confirm you can get your data and configuration back out on terms you can live with. Those two answers cover most of the dependency risk a bad signature creates. Treat anything a sales rep states verbally as unconfirmed until it appears in the contract, the DPA, or documentation you can save.

## Group 1: Vendor Identity And Stability

| Check | What to look for | Why it matters |
|---|---|---|
| Legal home | Registered entity, country, and the contracting party named in the order form | The controlling jurisdiction shapes contracts, lawful-access exposure, and who you sue if it goes wrong. |
| Parent and ownership | Parent company, investors, and recent acquisitions | The brand you trust may be owned by an entity in a different jurisdiction with different incentives. |
| Funding and longevity | Funding stage, profitability signals, years in market, customer count | A vendor that runs out of money is a sovereignty risk; a sudden shutdown is harder to recover from than a price rise. |
| EU presence | A real EU entity for contracting, billing, and support, not just an EU sales page | An EU entity changes who you contract with and where a dispute is heard. |

EU vendor and EU hosting are not the same signal, and conflating them is a common diligence gap. A US-owned company can host in Frankfurt; an EU-registered company can run on infrastructure governed by foreign law. See [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/) for why you need to check both.

## Group 2: Privacy And Data Flows

| Check | What to look for | Why it matters |
|---|---|---|
| DPA | A current, signable data processing agreement, not a "contact sales" placeholder | This is the document that defines the processor relationship under EU guidance. |
| Subprocessor list | A named, dated, public list with a change-notification process | Every subprocessor is another party touching your data, often in another jurisdiction. |
| Data residency by plan | The region for primary storage, backups, logs, and support access — and which plan it requires | EU hosting often applies to primary data only; backups, logs, and support tooling can sit elsewhere. |
| Transfers | Transfer mechanism and safeguards for any non-EU processing | International transfers carry their own diligence obligations and documentation needs. |
| Data collected | What the vendor collects beyond your records: telemetry, analytics, training use | Hidden collection and model-training clauses are where unplanned exposure begins. |

Do not accept "GDPR-compliant" or "secure" as a conclusion. Ask what each claim rests on, then save the artifact: a signed DPA, a dated subprocessor list, residency documentation per plan, and an explicit statement on whether your data is used to train models. A badge on a pricing page is not evidence.

## Group 3: Security And Access

| Check | What to look for | Why it matters |
|---|---|---|
| Authentication | SSO, enforced MFA, and session controls available on your plan | Account takeover is a faster route to data loss than most breaches; ENISA SME guidance puts access control first. |
| Roles and permissions | Granular roles and least-privilege defaults, not just admin-or-user | Weak access control undermines every other privacy claim you verified. |
| Audit logs | A record of who did what and when, exportable to your own systems | You cannot investigate or recover from activity you cannot see. |
| Security posture | Independent attestations, a published vulnerability-disclosure process, breach-notification commitments | ENISA SME guidance treats documented process as the signal, not a single certificate. |

Tie the access tier to price early. SSO, audit-log export, and enforced MFA are routinely gated behind the top plan, so the secure configuration can cost materially more than the sticker price you were quoted.

## Group 4: Portability And Exit

| Check | What to look for | Why it matters |
|---|---|---|
| Export depth | Records, files, attachments, history, custom fields — and the workflows, templates, and reports built inside the tool | Portability depends on far more than a contacts CSV; the configuration is where lock-in lives. |
| Export format | Open, documented formats you could actually re-import elsewhere | An export you cannot reload is not a real exit. |
| Contract exit | Notice period, termination rights, data-return and deletion terms, post-termination access window | The time to read the exit clause is before you sign, not during the dispute. |
| Renewal and pricing | Auto-renewal terms, price-increase caps, the cost of the next seat, and usage cost cliffs | Renewal mechanics and uncapped increases are a quiet form of lock-in. |

A useful test: could you rebuild the working tool somewhere else from the export alone? Most vendors let you pull the data; far fewer let you pull the automations, templates, and reports that make the data usable. Confirm in writing how long you keep access after termination — a hard cut-off on the renewal date can strand you mid-migration.

## Group 5: Resilience And Support

| Check | What to look for | Why it matters |
|---|---|---|
| Backup and recovery | The vendor's backup cadence and restore guarantees, plus whether you can take your own tested copies | Resilience depends on backups you have verified, not vendor promises. |
| SLA | Stated uptime, the remedy when it is missed, and whether the remedy is a credit or something meaningful | An SLA with only a service-credit remedy transfers most outage risk to you. |
| Incident history | A status page with real history, and how past incidents were communicated | Past transparency predicts how the next outage will be handled. |
| Support jurisdiction | Where support staff sit, what data they can access, and the realistic response time on your plan | Support access is a data-flow and a residency question, not only a service one. |

## Group 6: Automation And Agent Governance

| Check | What to look for | Why it matters |
|---|---|---|
| Action surface | What automations and agents can read, write, send, delete, merge, and transfer | The blast radius of a bad run is defined by what the tool lets it touch. |
| Approval boundaries | Whether customer-facing, destructive, and bulk actions can be gated for human approval | Delegated actions need a narrow, recoverable scope before they are switched on. |
| Logging | A per-action log of automated changes, attributable to the automation or agent that made them | You cannot audit or undo an automated run you cannot trace. |
| Rollback | Version history, undo, or restore for changes an automation makes | Native AI features are not agent readiness; recoverability is. |

Native AI features in the marketing copy tell you nothing about whether you can operate an agent safely. Agent readiness is data quality, a real action surface, approval boundaries, attributable logs, and rollback. Verify those before you let any automation act on customer or financial records.

## Red Flags

- No signable DPA, or "contact sales" where the DPA should be.
- A subprocessor list that is undated, unpublished, or has no change-notification process.
- Data residency that covers primary storage only, with backups, logs, or support access left vague.
- A clause permitting your data to be used to train models, with no opt-out.
- SSO, MFA, or audit-log export gated so high the secure configuration is unaffordable.
- No documented export of configuration and workflows — only a flat data dump.
- Auto-renewal with no price-increase cap and a long notice period.
- An SLA whose only remedy is a service credit, paired with no public incident history.

## The Verdict

A vendor is sovereign enough when the evidence across these six groups matches your risk level and recovery capacity — not when it scores highest on any single line. Gather the artifacts as you go: the signed DPA, the dated subprocessor list, the residency statement per plan, the export sample, the exit clause, and the automation permission model. The written file you build during diligence is what turns a gut feeling into a defensible decision, and it is the record you will be glad to have at renewal.

## Related Pages

- Evaluate your category and stack with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
- See how these checks roll into a score in the [software sovereignty score methodology](/guides/software-sovereignty-score/).
- Understand why hosting region and ownership are separate signals in [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/).
- Turn export, backup, and recovery into routines with the [resilient software stack checklist for SMBs](/guides/resilient-software-stack-smb/).
