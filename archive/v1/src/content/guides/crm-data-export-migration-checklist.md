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
title: CRM Data Export And Migration Checklist
summary: Use this checklist to export everything that matters from a CRM, re-import it cleanly, keep consent and lawfulness intact, and cut over with a tested rollback plan.
permalink: /guides/crm-data-export-migration-checklist/
seo:
  primary_query: CRM data export checklist
  secondary_queries:
    - CRM migration checklist
    - export CRM data
    - how to migrate CRM data
  search_intent: checklist
  target_question: What do you need to export and check when migrating CRM data?
  direct_answer: >-
    Export more than contacts: companies, deals, activities, notes, custom
    fields, attachments, email history, consent and subscription preferences,
    and automation config. Confirm open formats and API completeness, preserve
    consent and lawfulness, test the import on a sandbox, verify record counts,
    and back up before and after. Treat export depth and lock-in as buying
    criteria.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    A CRM migration is a portability and recovery exercise: get every object
    and relationship out in an open format, keep consent and lawfulness intact,
    and cut over with a tested rollback. Most data loss happens in what does not
    round-trip, not in the contacts file.
  follow_up_questions:
    - What CRM data does not survive a migration?
    - How do you keep GDPR consent valid when migrating CRM data?
    - How do you roll back a failed CRM cutover?
---

## How To Use This Checklist

Run this before you commit to a new CRM and again before the cutover, not after the old contract lapses. Most teams export the contacts file, see a few thousand rows, and assume the migration is done. The data that breaks a CRM move is everything around the contact: the deals it is linked to, the notes that explain why, the consent record that makes outreach lawful, and the automations that nobody re-creates until a customer complaint surfaces.

Work the groups in order. Group 1 tells you what you are actually moving. Group 2 tells you whether it will reload cleanly. Group 3 keeps the migration lawful. Group 4 is how you cut over without losing a quarter of pipeline history. If you only have an afternoon, do Group 1 and Group 4: know what you must carry, and never delete the old system until the new one is verified.

This is portability and recovery diligence, not legal advice. Where consent and lawfulness are involved, confirm the specifics with whoever owns data protection in your organisation.

## Group 1: What To Export Beyond Contacts

A contacts CSV is the smallest part of a CRM. The value lives in the relationships between objects and the history attached to them.

| Object | What to export | Why it matters |
|---|---|---|
| Companies / accounts | Records plus the contact-to-company links | Contacts without their account relationships lose segmentation and ownership. |
| Deals / opportunities | Stage, value, owner, close date, and the contact/company they link to | This is your pipeline; orphaned deals make forecasting and history worthless. |
| Activities / notes | Calls, meetings, tasks, and free-text notes with timestamps and authors | Notes are the institutional memory of why a deal moved; they rarely re-import cleanly. |
| Custom fields | Field names, types, picklist values, and the data in them | Custom fields encode your sales process; unmapped fields drop silently. |
| Attachments / files | Documents, contracts, and images linked to records | File payloads often sit outside the main export and need a separate API pull. |
| Email history | Logged threads and message associations | Lost email history breaks context for the next person to touch the account. |
| Consent & subscription preferences | Opt-in status, source, timestamp, and unsubscribe state | This is the lawful basis for contact; losing it can make outreach non-compliant. |
| Pipeline / automation config | Pipelines, stages, workflows, sequences, scoring rules | Configuration is what makes the data usable; almost none of it round-trips. |
| Reports & dashboards | Saved report definitions and filters | Reports must usually be rebuilt by hand in the new tool. |

The export-depth test from sovereignty diligence applies directly here: could you rebuild the working CRM elsewhere from the export alone? If the answer is "the data, but not the process", you have measured your lock-in.

## Group 2: Export Format And Re-Import

Getting data out is not the same as getting it back in. Check the format and the API before you trust the migration.

| Check | What to look for | Why it matters |
|---|---|---|
| Open, documented formats | CSV, JSON, or a documented schema you can map | A proprietary or undocumented export is not a real exit. |
| API completeness | Read access to every object, including notes, files, and consent fields | Many exports cover contacts and deals but not activity history or attachments. |
| Relationship integrity | Stable record IDs so links survive the move | Without IDs, contact-to-deal and contact-to-company links break on import. |
| Re-import path | A documented importer or API on the destination, with field mapping | An export with no clean import target just moves the problem. |
| Rate limits & volume | API throttling, batch sizes, and export caps | Large datasets can take days or hit limits mid-pull. |

What does **not** round-trip, and must be rebuilt by hand:

- **Automations, workflows, and sequences** — logic does not export as data.
- **Layouts, page designs, and views** — UI configuration is tool-specific.
- **Reports and dashboards** — definitions rarely transfer between vendors.
- **Permissions and role structures** — access models differ per tool.

Plan rebuild time for these before the cutover. They are the hidden cost of a CRM move and the reason migrations slip.

## Group 3: GDPR-Aware Migration

A migration moves personal data, so the lawful basis and obligations move with it. Keep this group close to whoever owns data protection.

| Check | What to do | Why it matters |
|---|---|---|
| Consent & lawfulness preserved | Carry opt-in status, source, and timestamp into the new system | Lawful basis must remain demonstrable after the move, not be reset to blank. |
| Data minimisation | Migrate only the records and fields you still need | Stale or unnecessary personal data carried over increases exposure. |
| Deletion of the old system | Plan and document decommissioning once cutover is verified | Leaving a populated old CRM live is a forgotten copy of personal data. |
| Processor agreements during dual-running | Confirm a DPA is in place with both old and new vendors while both hold data | During dual-run, two processors hold the same personal data at once. |
| Records of processing | Update your processing records to reflect the new tool and flows | The register should match where data actually lives. |

Migration is a good moment to delete what you should not be keeping. Minimising during the move is cheaper than auditing it later, and a smaller dataset imports faster and cleaner.

## Group 4: Cutover And Recovery

The cutover is where a tested plan separates from a hopeful one. Never treat the production import as the test.

| Step | What to do | Why it matters |
|---|---|---|
| Sandbox test import | Run a full import on a trial or sandbox instance first | The test reveals broken mappings before they reach live data. |
| Verify record counts | Reconcile counts per object: contacts, companies, deals, activities | Silent drops show up only when you compare totals on both sides. |
| Spot-check relationships | Open sample records and confirm links, notes, and files came across | Counts can match while relationships are broken. |
| Dual-run & rollback plan | Keep the old system read-only and switchable-back until verified | A rollback path turns a failed cutover into an inconvenience, not a crisis. |
| Backups before and after | Take a verified backup of the source before and the destination after | Backups you have tested are the only real recovery, not vendor promises. |

Keep the old CRM read-only during dual-running rather than editing in both. Two live systems diverge within days and you lose the ability to roll back cleanly.

## Common Migration Traps

A few failure modes account for most CRM migration pain:

- **Hidden dependencies** — a field used by a scoring rule or a report looks unused until you drop it and the workflow quietly stops firing.
- **Integrations** — connected tools (forms, marketing, support, billing) keep writing to the old CRM or break on the new schema; map and re-point every integration before cutover.
- **History loss** — notes, email threads, and activity timelines are the first casualties because they are the hardest objects to export with their associations intact.

Each of these is invisible in a row-count check and obvious three weeks later. Surface them during the sandbox test.

## The Verdict

Export depth and lock-in are buying criteria, not afterthoughts. Score a candidate CRM on whether you could carry the whole working system out of it, in open formats, with relationships and consent intact, before you score it on features. A CRM is portable enough when you have verified the export, tested the import on a sandbox, preserved lawful basis, and proven you can roll back, not when the vendor says migration is "easy".

## Related Pages

- Compare privacy-conscious options in the [CRM category guide](/categories/crm/).
- Pair this with the [GDPR-compliant CRM diligence guide](/guides/gdpr-compliant-crm/) for vendor evidence checks.
- Build export and recovery into the wider stack with the [resilient SMB software stack checklist](/guides/resilient-software-stack-smb/).
- Apply the same lens across every tool with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
