---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_enisa_sme_cybersecurity_guide_2026_06
layout: layouts/article.njk
eyebrow: Checklist
title: Email And Document Export Checklist For European SMBs
summary: Use this checklist to export and back up your email, calendars, contacts, and documents from a workspace suite so you keep a portable copy, can offboard a departing employee cleanly, and can leave or recover without losing files.
permalink: /guides/email-document-export-checklist/
seo:
  primary_query: email and document export checklist
  secondary_queries:
    - export Google Workspace or Microsoft 365 data
    - email backup formats mbox pst eml
    - leave Microsoft 365 without losing files
    - departing employee mailbox and file export
  search_intent: checklist
  target_question: How do I export and back up email and documents from a workspace suite so I keep a portable copy?
  direct_answer: >-
    Export email to mbox, PST, or EML, calendars to ICS, contacts to vCard, and
    documents to open or OOXML formats, then keep your own scheduled backup
    outside the suite. Check that exports include shared-drive files owned by
    others, permissions, and version history, because most leave them out. Treat
    this as a portability and offboarding routine, not a one-off.
  schema_type: Article
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    A workspace suite is not a backup. To stay portable, export email to mbox,
    PST, or EML, calendars to ICS, contacts to vCard, and documents to OOXML or
    open formats, and run your own scheduled backup outside the suite. The gaps
    that hurt are shared-drive files owned by other accounts, permission
    structures, and version history, which most native exports drop.
  follow_up_questions:
    - What email export format keeps the most data, mbox, PST, or EML?
    - Does a workspace suite's built-in export back up shared drives and version history?
    - How do I export a departing employee's mailbox and files before deleting the account?
---

## How To Use This Checklist

Run this before you commit deeply to a workspace suite, and again on a schedule once you have, not on the day you decide to leave. A European SMB keeps portability by exporting email to a mailbox format like mbox, PST, or EML, calendars to ICS, contacts to vCard, and documents to OOXML or open formats, then holding its own backup outside the suite. The catch is completeness: native "download your data" tools routinely exclude shared-drive files owned by other accounts, the permission structure around them, and version history, so a clean-looking export can still be missing the files you most need.

Work the groups in order. Groups 1 to 3 cover what you export and what each format quietly loses. Group 4 is the one most teams skip and regret: the suite is not your backup. Group 5 is offboarding, where an account deletion can erase files no one else can reach. Group 6 is the personal-data and processor side, where export doubles as your GDPR data-portability path.

If you only have an hour, do Group 4 and Group 5. A tested backup you own and a clean offboarding export prevent the two failures that actually destroy data: a suite outage or account lockout with no copy elsewhere, and a departing employee's files vanishing when their licence is reclaimed.

A vendor "export" button is not portability by itself. What matters is which formats it produces, what those formats drop, and whether the copy lands somewhere you control. This page is operational guidance, not legal advice.

## Group 1: Email Export — Formats And What Is Lost

Decide the format before you click export, because each one keeps and drops different things. The dividing line is whether you need a faithful archive you can search and re-import, or just readable copies.

| Check | What to look for | Why it matters |
|---|---|---|
| Export format | mbox, PST, or per-message EML, confirmed for your plan | mbox and PST hold whole folder structures; loose EML files lose foldering unless the tool preserves it. |
| Folder and label fidelity | Whether folders, labels, and read/unread state survive | Gmail labels are not folders; a flat export can collapse a carefully sorted mailbox. |
| Attachments and inline images | Whether attachments export inline or are stripped | An archive that drops attachments is missing the contracts and invoices you kept the mail for. |
| Metadata | Headers, timestamps, sender/recipient chains | Without original headers you cannot prove when a message arrived or reconstruct a thread order. |
| Re-import path | Whether the format loads into another mail client or provider | An export you cannot re-import is a read-only relic, not a migration. |
| Size and time limits | Per-export caps and expiry on download links | Large mailboxes get split or throttled; expired links mean starting the export over. |

The non-obvious trap is format symmetry. PST re-imports cleanly into another Microsoft environment but is awkward elsewhere; mbox is widely readable but Gmail's label model does not map onto mbox folders, so a round trip can reshape your mailbox. Confirm the export format your plan produces before you rely on it, and test one re-import while you still have the source.

## Group 2: Documents And Shared Drives — Ownership And Format Portability

Documents are where "download your data" quietly under-delivers. The question is not whether files export, but which files, in what format, and whether the ones you need are even owned by the account doing the export.

| Check | What to look for | Why it matters |
|---|---|---|
| Native vs open format | Whether Docs/Sheets/Slides export to OOXML (docx/xlsx/pptx) or open formats | Native cloud documents are not files on disk; export quality varies, and complex formatting or formulas can shift. |
| Shared-drive coverage | Whether the export includes shared or team drives, not just My Drive | Personal export tools often cover only files the account owns, missing shared team files entirely. |
| Files owned by others | Who owns each file in a shared space | A file shared with you is not yours to export; if its owner leaves, the file can go with them. |
| Version history | Whether prior versions and revision history are included | Exports almost always flatten to the current version, so audit trails and prior drafts are lost. |
| Permission structure | Whether sharing settings and access lists are captured | You get the files but not who could see them, which you must rebuild by hand on the other side. |
| Embedded and linked content | Comments, suggestions, linked sheets, embedded charts | Cross-document links break on export; a spreadsheet pulling from another can arrive as dead references. |

The soft lock-in here is real but survivable. Cloud-native documents in a proprietary editor are not a file format you own until you export them, and OOXML round-trips are usually good enough for text but lossy for complex spreadsheets and slide layouts. Treat "we can export to docx" as a claim to test on your messiest real file, not a guarantee. Shared drives are the bigger risk: confirm your export tool reaches team-owned content, because the personal data-download path frequently does not.

## Group 3: Calendars And Contacts — The Easy Wins You Still Miss

Calendars and contacts export in well-understood open formats, so this group is quick, but the details bite when you skip them.

| Check | What to look for | Why it matters |
|---|---|---|
| Calendar format | ICS export per calendar, including shared and resource calendars | ICS is portable, but shared or room calendars are often owned elsewhere and missed. |
| Recurring and exception events | Whether recurrence rules and one-off changes survive | A rescheduled instance in a recurring series can silently revert or duplicate on re-import. |
| Contact format | vCard (vcf) or CSV export of the full directory | vCard preserves richer fields; a thin CSV can drop notes, groups, and multiple addresses. |
| Groups and distribution lists | Whether labels, groups, and shared address books export | Distribution lists frequently live at the org level and are not in a personal contact export. |
| Attendee and organiser data | Whether events keep organiser and attendee lists | An event stripped of attendees loses the record of who was actually involved. |

Do not assume the org-level directory comes down with a personal export. Company-wide contact lists, room resources, and shared calendars usually belong to the admin, not the user, so a per-user export leaves them behind unless an administrator runs the org-level one.

## Group 4: Backup Ownership And Cadence — The Suite Is Not Your Backup

This is the group teams assume is handled and it usually is not. A workspace suite keeps your data available; it does not protect you from your own deletion, a ransomware sync, a billing lapse, or an account lockout. That is your job.

| Check | What to look for | Why it matters |
|---|---|---|
| Where the copy lives | A backup stored outside the suite, ideally under separate control | A copy inside the same account is lost in the same lockout, breach, or accidental deletion. |
| Cadence | A scheduled, automatic export or third-party backup, not manual clicks | A backup that depends on someone remembering is the one that is stale when you need it. |
| Retention window | How far back you can recover, and how it lines up with the suite's own bin | Native trash and retention windows are short; once they lapse, deletions are unrecoverable. |
| Restore test | A dated test that you can actually read and re-import a backup | An untested backup is a hope, not a recovery path. |
| Coverage check | Whether the backup includes mail, drives, calendars, and contacts, not just files | A file-only backup silently omits the mailbox you most need after an incident. |
| Independence | Whether recovery depends on the suite being available at all | If restoring requires the suite you are locked out of, it is not a backup. |

ENISA's guidance for small organisations treats regular, tested backups and the ability to restore as core cyber-hygiene, not an optional extra, and stresses keeping a copy that a live-system compromise cannot reach. The same discipline answers the portability question: a backup you own outside the suite is also your escape hatch if you ever leave. The non-obvious cost is that a native retention or "recycle bin" setting inside the suite looks like a backup and is not one, because it lives in the same account that a lockout, breach, or lapsed subscription takes down with it.

## Group 5: Departing-Employee Offboarding Export — Before You Reclaim The Licence

Offboarding is where export turns urgent. Reclaiming a licence or deleting an account can erase the leaver's mailbox and any files they solely owned, including files they shared with the team. Capture everything first.

| Check | What to look for | Why it matters |
|---|---|---|
| Mailbox export before deletion | A full mailbox export or transfer while the account is still active | Once the account is deleted, the mailbox and its history are usually gone. |
| Sole-owned shared files | Files the leaver owned but the team relies on | Team files owned by a departing account can disappear when their licence is reclaimed. |
| Ownership transfer | Reassigning file and calendar ownership to a remaining account | Transfer keeps files in place; export alone leaves the team without live access. |
| Grace period | How long a suspended account's data survives before purge | Suspension windows are short; plan the export inside that window, not after. |
| Delegated and shared access | Delegate rights, shared mailboxes, and calendar shares the person held | These break silently on offboarding and are easy to miss until someone can't get in. |
| Litigation or retention hold | Whether any obligation requires keeping the leaver's data | Deleting data under a retention or legal-hold requirement is a costly mistake. |

The order matters more than the tools. Transfer ownership of files the team still needs to a remaining account, export the mailbox, confirm both, and only then reclaim the licence. Doing it in the reverse order is the classic way an SMB loses a departed employee's client folder for good.

## Group 6: Personal Data And Processor Diligence — Export As A GDPR Path

Your export routine is not only operational; it is part of how you meet data-subject rights and understand who holds your data. Frame it that way and it earns its keep twice.

| Check | What to look for | Why it matters |
|---|---|---|
| Portability format | Whether personal data exports in a structured, commonly used, machine-readable format | GDPR Article 20 frames portability around exactly this kind of reusable format, not a PDF dump. |
| Scope of a subject request | Mail, files, calendar, and metadata tied to one person | A data-portability or access request can span the whole suite, not just one mailbox. |
| Processor agreement | A DPA with the suite provider covering the data you hold | The provider processes personal data on your behalf; the agreement is your basis for that. |
| Subprocessors and hosting | Where the data is stored and who else touches it | You cannot answer where your data goes without knowing the provider's subprocessors and regions. |
| Deletion and export together | Being able to export before you exercise deletion | You often need a defensible copy before you erase, both for the business and for the record. |

EDPB guidance for SMEs frames the controller's duty around knowing where personal data sits, keeping a processor agreement in place for each provider that handles it, and being able to act on data-subject requests; a workspace suite that holds your mail and files is a processor in exactly that sense. A reliable export path is what makes a portability or access request answerable rather than a scramble. This is diligence to perform for your own setup, not a compliance certificate this page can grant.

## A Worked Leave-The-Suite Test

Use these questions to judge whether you could actually leave your current suite, or recover from losing access, without losing data. If any answer lands in the right-hand column, close that gap before you depend on the suite further.

| Question about your export posture | Portable enough | Fix before you rely on it |
|---|---|---|
| Can you export all mail to mbox, PST, or EML? | Yes, tested a re-import | Only readable copies, or never tested |
| Do documents export to OOXML or open formats you can open elsewhere? | Yes, checked your messiest file | Only viewable in the native editor |
| Does the export include shared-drive and team-owned files? | Yes, admin-level export run | Only files the account personally owns |
| Do you hold a scheduled backup outside the suite? | Yes, automatic and tested | Only the suite's own trash and retention |
| Can you offboard a leaver without losing their team files? | Yes, transfer-then-export order set | Delete the account and hope |
| Is a DPA in place and do you know the hosting region? | Yes, both confirmed | Not checked |

A practical default for a small team: automate a backup of mail, drives, calendars, and contacts to storage you control, run an admin-level export at least quarterly, and keep a written offboarding order that transfers ownership before any account is reclaimed. Tighten the cadence for anything you could not rebuild from memory.

## The Verdict

You have portable, recoverable export coverage when your mail comes out in a re-importable mailbox format, your documents come out in formats you can open outside the native editor, your calendars and contacts export as ICS and vCard, your shared-drive and team-owned files are actually included, you hold a tested backup outside the suite, and your offboarding transfers ownership before it deletes anything. None of that is guaranteed by an export button; it comes from checking what each format drops and running the routine on a schedule. The two failures that destroy data are trusting the suite as its own backup and deleting a leaver's account before capturing their files. Confirm vendor-specific limits and formats for your own plan, and treat this as operational guidance, not legal advice.

## Related Pages

- Compare the two mainstream suites and their EU trade-offs in the [workspace suites category](/categories/workspace-suites/), or read the profiles for [Microsoft 365](/tools/microsoft-365/) and [Google Workspace](/tools/google-workspace/).
- Set the admin side of the same suites with the [workspace admin controls checklist](/guides/workspace-admin-controls-checklist/).
- Put export and backup inside a broader plan with the [resilient software stack guide for SMBs](/guides/resilient-software-stack-smb/).
- Fold portability into wider diligence with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
