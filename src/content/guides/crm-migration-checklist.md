---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
layout: layouts/article.njk
eyebrow: Checklist
title: CRM Migration Checklist For European SMBs
summary: "A phase-by-phase project checklist for moving CRM: scope and owners, data prep, cutover with rollback, integration rebuild, and decommissioning the old system on a schedule you can actually run."
permalink: /guides/crm-migration-checklist/
seo:
  primary_query: CRM migration checklist
  secondary_queries:
    - CRM migration plan
    - how to migrate to a new CRM
    - CRM migration project steps
  search_intent: checklist
  target_question: How do you plan and run a CRM migration from start to finish?
  direct_answer: >-
    Run a CRM migration as a six-phase project: scope why you are moving and
    who owns it, prepare and minimise the data, export and import in open
    formats, rebuild integrations and automations, cut over with a sandbox test
    and rollback plan, then decommission the old system and delete data on a
    retention schedule. Plan rebuild time, not just data transfer.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    A CRM migration is a project, not a data export. The export is one phase of
    six: scope and ownership, data prep, export and import, integration rebuild,
    cutover with rollback, and decommissioning. Migrations slip on what does not
    round-trip and on the integrations nobody re-pointed, not on the contacts
    file.
  follow_up_questions:
    - How long does a CRM migration take for an SMB?
    - Who should own a CRM migration project?
    - What goes wrong most often in a CRM migration?
---

## How To Run A CRM Migration

Treat a CRM move as a project with six phases, not a one-day export. The phases are: scope and ownership, data preparation, export and import, integration and automation rebuild, cutover, and decommissioning. The data transfer itself is one phase; the work that overruns is everything around it, especially the integrations nobody re-pointed and the automations nobody re-built.

If you only plan three things, plan these: name a single owner, never delete the old system until the new one is verified, and budget rebuild time for automations, reports, and integrations that do not move as data. This page is the end-to-end project plan. For the mechanics of getting records out and back in cleanly, use the dedicated [CRM data export and migration checklist](/guides/crm-data-export-migration-checklist/) alongside it.

This is project and recovery diligence, not legal advice. Where consent, lawful basis, and retention are involved, confirm the specifics with whoever owns data protection in your organisation.

## Phase 1: Plan And Scope

Decide why you are moving and what "done" looks like before anyone touches data. A migration with no agreed success criteria runs until people are tired, not until it is finished.

| Item | What to decide | Why it matters |
|---|---|---|
| Reason for moving | The specific problem the new CRM must solve | "The old one is annoying" produces scope creep; a named problem bounds the project. |
| Inventory of the old system | Every object, integration, automation, report, and custom field in use | You cannot scope a move you have not catalogued; surprises surface at cutover. |
| Single owner | One accountable owner plus a named deputy | Shared ownership means nobody chases the broken import on go-live day. |
| Stakeholders and sign-off | Who from sales, ops, and data protection must approve | Missing sign-off late forces rework or a delayed cutover. |
| Success criteria | Record counts, working integrations, adoption target, a go/no-go bar | A measurable bar lets you call the migration finished and stop. |
| Timeline and freeze window | Target cutover date and a change freeze on the old system | Editing the source during migration is how counts drift and rollback breaks. |

Scope what you are *not* doing too. A migration is the wrong time to redesign your sales process; carry the working process across first, improve it after adoption settles.

## Phase 2: Prepare The Data

Clean before you carry. Moving stale, duplicated, or unnecessary data costs import time, raises exposure, and pollutes the new system on day one.

| Item | What to do | Why it matters |
|---|---|---|
| Clean and dedupe | Merge duplicates and fix broken records in the source first | Dedupe in the old system where the relationships are intact, not after import. |
| Field mapping | Map every source field to a destination field or mark it dropped | Unmapped fields drop silently; an explicit map is the contract for the move. |
| Decide what not to bring | List records and fields to leave behind: dead leads, obsolete fields | A smaller, current dataset imports faster, cleaner, and with less risk. |
| Data minimisation | Migrate only personal data you still have a reason to hold | Carrying stale personal data forward increases exposure with no upside. |
| Consent and lawful basis | Confirm opt-in status, source, and timestamp will carry across | Lawful basis must stay demonstrable after the move, not reset to blank. |

The field-by-field export and import mechanics — which objects round-trip, format and API checks, relationship integrity — live in the [CRM data export and migration checklist](/guides/crm-data-export-migration-checklist/). Settle the mapping here before you run a single export.

## Phase 3: Export And Import

This is the data-movement phase. Keep it brief here and work the [export and migration checklist](/guides/crm-data-export-migration-checklist/) for the detail; the project risk is in what does not survive the move.

| Item | What to do | Why it matters |
|---|---|---|
| Export depth | Pull every object, not just contacts: companies, deals, notes, files, consent | The value is in the relationships and history, not the contacts CSV. |
| Open formats and re-import | Confirm open formats out and a documented import path in | An export you cannot reload cleanly is not a real migration. |
| What does not round-trip | List the things you must rebuild by hand, not import | Automations, reports, layouts, and permissions move as work, not as data. |

Automations, sequences, page layouts, saved reports, dashboards, and role structures do not export as data. Build the rebuild of these into the project plan now; they are the hidden cost that makes migrations slip, and assuming they "come across" is the most common scheduling mistake.

## Phase 4: Integrations And Automations

Every connected tool that wrote to the old CRM has to be found, re-pointed, re-authorised, and re-tested. This is the phase teams most often underestimate.

| Item | What to do | Why it matters |
|---|---|---|
| Integration inventory | List every connected system: forms, marketing, support, billing, telephony | An integration nobody remembered keeps writing to the dead CRM after cutover. |
| Re-point and re-authorise | Update endpoints and re-do OAuth or API keys for the new CRM | Connections silently fail or duplicate data if left pointing at the old system. |
| Rebuild automations | Re-create workflows, sequences, and scoring rules in the new tool | Logic does not import; it has to be rebuilt and verified against the source. |
| Automation governance | Set approval boundaries for customer-facing, bulk, and destructive actions | A freshly rebuilt automation firing on live data is a high blast-radius risk. |
| Test each connection | Trigger each integration end to end on test data | An untested integration is an assumption, not a working connection. |

Treat newly rebuilt automations as untrusted until proven. Keep customer-facing, bulk, and destructive actions human-approved through the first weeks, and confirm what each automation can send, delete, merge, or transfer before you enable it. See the [automation governance checklist](/guides/automation-governance-checklist/) for the approval and audit pattern.

## Phase 5: Cutover

The cutover is where a tested plan separates from a hopeful one. Never treat the production import as the test.

| Item | What to do | Why it matters |
|---|---|---|
| Sandbox test import | Run a full import on a trial or sandbox first | The test surfaces broken mappings before they reach live data. |
| Verify record counts | Reconcile totals per object on both sides | Silent drops only show up when you compare counts, not features. |
| Dual-run | Keep the old system read-only and switchable-back until verified | Editing both systems diverges them within days and breaks rollback. |
| Backups before and after | Take a verified backup of source before and destination after | Tested backups are the only real recovery, not vendor promises. |
| Rollback plan | Write the exact steps and the go/no-go decision owner | A rollback path turns a failed cutover into an inconvenience, not a crisis. |

Keep the old CRM read-only during dual-running rather than editing in both. Two live systems diverge fast, and the moment data has changed in both you have lost the ability to roll back cleanly.

## Phase 6: After Go-Live

The migration is not finished at cutover. It is finished when the team has adopted the new tool and the old system is decommissioned on a retention schedule.

| Item | What to do | Why it matters |
|---|---|---|
| Train the team | Run focused training on the new workflows and where data moved | Adoption fails quietly when people keep their own spreadsheets instead. |
| Monitor adoption | Track logins, records created, and pipeline updates for the first weeks | Low adoption is a migration failure even when the data is perfect. |
| Decommission old system | Schedule and document shutdown once success criteria are met | A populated old CRM left live is a forgotten, unmanaged copy of personal data. |
| Delete data per retention | Delete source data on your retention schedule and update processing records | Retention and your records of processing should match where data now lives. |
| Stop dual DPAs | Confirm the old vendor's processing ends and the agreement is closed out | Two processors holding the same personal data should not outlast the move. |

Set a calendar date for decommissioning at cutover, not "when we get to it". The old system tends to live on for months as a security and retention liability precisely because nobody owns turning it off.

## Common Traps

A few failure modes account for most CRM migration pain, and none of them show up in a row-count check:

- **No single owner** — the project stalls because broken imports and re-pointed integrations have no one accountable to fix them.
- **Underscoping the rebuild** — automations, reports, and layouts are assumed to "come across" and instead consume the back half of the timeline.
- **Orphaned integrations** — a forms or billing connection keeps writing to the old CRM, or breaks on the new schema, days after everyone declared the move done.
- **Deleting the old system too early** — decommissioning before counts and relationships are verified removes the only rollback you had.
- **Treating cutover as the finish line** — the data moves but the team does not, and the migration quietly fails on adoption.

Surface these during the sandbox test and the integration phase, where they are cheap to fix, not three weeks after go-live where they are not.

## The Verdict

A CRM migration is a project measured by what arrives working, not by what was exported. Plan it in six phases, give it one accountable owner, and budget more time for rebuilding integrations, automations, and reports than for moving the data. A migration is done when counts and relationships are verified, integrations are re-pointed and tested, consent and lawful basis are intact, the team has adopted the new tool, and the old system is decommissioned on a retention schedule with a rollback you never needed to use.

## Related Pages

- For the export and re-import mechanics, work the [CRM data export and migration checklist](/guides/crm-data-export-migration-checklist/).
- Compare privacy-conscious options in the [CRM category guide](/categories/crm/).
- Build export, backup, and recovery into the wider stack with the [resilient SMB software stack checklist](/guides/resilient-software-stack-smb/).
- Apply the same diligence across every tool with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
