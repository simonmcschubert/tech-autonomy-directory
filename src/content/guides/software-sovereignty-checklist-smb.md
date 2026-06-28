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
eyebrow: Checklist
title: Software Sovereignty Checklist For European SMBs
summary: Use this checklist to review vendor dependency, data residency, privacy evidence, export, lock-in, and automation governance before choosing business software.
permalink: /guides/software-sovereignty-checklist-smb/
seo:
  primary_query: software sovereignty checklist SMB
  secondary_queries:
    - digital sovereignty checklist small business
    - software vendor diligence checklist Europe
    - privacy software checklist SMB
  search_intent: checklist
  target_question: What should a European SMB check before choosing sovereignty-aware software?
  direct_answer: >-
    A European SMB should check vendor jurisdiction, DPA, subprocessors, data
    residency, export depth, deletion support, admin controls, audit history,
    integration data flows, backup or recovery options, lock-in risk, and human
    approval boundaries for automation. A tool is sovereign enough only when
    those controls match the team's risk and maintenance capacity.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    Software sovereignty is a practical diligence checklist: know who controls
    the service, where data flows, how you leave, and how you recover.
  follow_up_questions:
    - Which evidence should vendors provide?
    - What is the difference between EU vendor and EU hosting?
    - How should automation be reviewed?
---

## How To Use This Checklist

Run this before you sign a contract or migrate data into a new tool, not after. Each item names what to check and why it matters for control, data residency, portability, and lock-in. Work the groups in order: the early groups decide whether a tool is acceptable at all, while the later groups decide how safely you can operate and leave it.

If you only have an hour, do Group 1 and Group 4. Knowing who controls the service and whether you can get your data back out covers most of the real dependency risk.

## Group 1: Who Controls The Service

| Check | What to look for | Why it matters |
|---|---|---|
| Vendor jurisdiction | Legal home, ownership, and parent company | The controlling jurisdiction shapes contracts, lawful-access exposure, and dependency risk. |
| EU presence | EU entity, EU support, EU billing | A real EU entity changes who you contract with and where disputes land. |
| Vendor stability | Funding, ownership changes, product longevity | Acquisitions and shutdowns are a sovereignty risk, not just a commercial one. |

EU vendor and EU hosting are different signals. An EU vendor is legally based in Europe; EU hosting means data is stored or processed in an EU region. A tool can be one without the other, and neither removes the need to read the contract and subprocessor list.

## Group 2: Privacy Evidence And Data Flows

| Check | What to look for | Why it matters |
|---|---|---|
| DPA | A current, signable data processing agreement | This is the document that defines the processor relationship. |
| Subprocessors | A named, dated subprocessor list | Every subprocessor is another party that touches your data. |
| Data residency | Hosting and processing regions by plan | EU hosting can help, but confirm it covers backups, support, and logs, not just primary storage. |
| Transfers | Transfer terms and safeguards for non-EU processing | International transfers carry their own diligence under EU guidance. |
| Integrations | Which connected tools receive which fields | Hidden data flows are the most common source of unplanned exposure. |

Do not accept "GDPR-ready", "secure", or "sovereign" as a conclusion. A vendor claiming it is GDPR-compliant does not certify your use of it, and this checklist is not legal advice. Ask what each claim is based on: a current DPA, a dated subprocessor list, security documentation, and data-residency documentation are evidence; a badge on a marketing page is not.

## Group 3: Access Control And Auditability

| Check | What to look for | Why it matters |
|---|---|---|
| Roles and permissions | Granular roles, least-privilege defaults | Weak access control undermines every other privacy claim. |
| Authentication | SSO, MFA, session controls | Account takeover is a faster path to data loss than most breaches. |
| Audit logs | Who did what, when, and whether logs are exportable | You cannot investigate or recover from what you cannot see. |
| Admin ownership | A named owner and a backup admin per tool | Orphaned admin accounts are a quiet lock-in and security risk. |

## Group 4: Export, Backup, And Recovery

| Check | What to look for | Why it matters |
|---|---|---|
| Export depth | Records, files, notes, history, consent fields, configuration | Portability depends on more than a contacts CSV. |
| Export format | Open, documented formats you can actually re-import | An export you cannot reload elsewhere is not a real exit. |
| Backup | Whether you can take and store tested copies | Resilience depends on backups you have verified, not vendor promises. |
| Recovery | Undo, version history, restore, deletion handling | Recovery is the ability to reverse a bad change, not just retrieve old data. |

A useful test for export depth: ask whether you could rebuild the working tool somewhere else from the export alone. Most vendors let you pull the data; far fewer let you pull the workflows, automations, templates, and reports that make the data usable. That gap is where lock-in actually lives.

## Group 5: Lock-In And Automation Governance

| Check | What to look for | Why it matters |
|---|---|---|
| Workflow depth | Forms, templates, automations, reports built inside the tool | The deeper the workflow, the higher the switching cost. |
| API and portability | Stable API, webhooks, documented limits | Portability and agent actionability both depend on accessible interfaces. |
| Automation blast radius | What automations and agents can send, delete, merge, or transfer | Delegated actions need a narrow, recoverable scope. |
| Approval boundaries | Human approval for customer-facing, destructive, and bulk actions | Keep risky actions gated until the process is logged, tested, and recoverable. |

Review what any automation or agent can read, write, send, delete, merge, and transfer before you turn it on. Keep customer-facing, destructive, and bulk actions human-approved unless the process is narrow, logged, tested, and reversible.

## The Verdict

A tool is sovereign enough when the controls in these five groups match your team's risk level and maintenance capacity, not when it scores highest on any single one. Do not chase perfect autonomy at the cost of a stack nobody can operate. Document the answers as you go; the written record is what turns this from a feeling into diligence.

Next steps:

- See how these checks shape a full stack in the [digital sovereignty software stack for European SMBs](/guides/digital-sovereignty-software-stack-smb/).
- Pair this with the [resilient SMB software stack checklist](/guides/resilient-software-stack-smb/) for export, backup, and recovery routines.
- For a worked category example, read the [CRM privacy diligence guide for European SMBs](/guides/gdpr-compliant-crm/).
- See how scores and sovereignty judgments are formed in the [scoring methodology](/methodology/).
