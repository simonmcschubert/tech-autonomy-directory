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
title: Knowledge Base Export And Backup Checklist For European SMBs
summary: Use this checklist to test whether your team wiki exports completely, in a portable format, with its structure and history intact, and can actually be restored — so a European SMB is not locked in and does not lose the documentation its people and AI agents depend on.
permalink: /guides/knowledge-base-export-backup-checklist/
seo:
  primary_query: knowledge base export checklist
  secondary_queries:
    - back up Notion or Confluence content
    - knowledge base data portability
    - export team wiki without lock-in
    - restore a wiki from backup
  search_intent: checklist
  target_question: How do I export and back up my team knowledge base so I am not locked in and can recover it?
  direct_answer: >-
    Export and back up a knowledge base by confirming what actually comes out
    (pages, attachments, comments, history), that the format is portable
    Markdown or HTML you can re-import or read elsewhere, that structure and
    links survive, that copies land on a schedule in a separate location, that
    you have tested a real restore, and that personal data and the hosting
    vendor's processor terms are covered.
  schema_type: Article
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    A knowledge base is exported and backed up well when its full content,
    attachments, structure, links, and history come out in a portable format,
    copies are stored on a schedule outside the tool, and you have actually
    restored one to prove it works. Most wikis export text but silently drop
    comments, permissions, or version history, so test the export before you
    trust it.
  follow_up_questions:
    - Does a Markdown export of my wiki keep comments and page permissions?
    - How often should a small team back up its knowledge base?
    - Do GDPR data-portability rules apply to an internal team wiki?
---

## How To Use This Checklist

Run this before you commit a team's documentation to a wiki, and again the day you consider leaving one. You export and back up a knowledge base well by confirming what actually comes out of the tool, that the format is portable enough to read or re-import elsewhere, that structure and links survive the trip, that copies land on a schedule in a location separate from the wiki, that you have tested a real restore, and that personal data and the hosting vendor's processor terms are covered. Work the groups in order: completeness and format decide whether the export is worth anything, while structure, cadence, restore testing, and data diligence decide whether you can operate and recover from it.

If you only have an hour, do Group 1 and Group 5. Knowing exactly what your export omits, and proving you can restore what it keeps, tells you more about your real exposure than any vendor's "you can export anytime" line.

An export button is not a backup, and "we can export to Markdown" is not portability. The button tells you nothing about whether comments, page trees, internal links, or version history come with it, or whether the file you download can be opened by anything except the tool that made it. A knowledge base is the source your employees and your AI agents read from; an incomplete or unrestorable export means both lose their reference at the same moment. This page is operational guidance, not legal advice.

## Group 1: Export Completeness — What Actually Comes Out

Start by finding out what the export leaves behind, because most wikis omit something. Run a real export of a representative space, not a single page, and open the archive to see what is actually inside.

| Check | What to look for | Why it matters |
|---|---|---|
| Page body content | The full text of every page, not just published or top-level ones | Drafts, archived pages, and personal spaces are often excluded from a bulk export by default. |
| Attachments and media | Images, PDFs, and file uploads exported as real files, not dead links | A wiki page whose diagrams and specs are broken links is documentation you cannot use. |
| Comments and inline discussion | Comment threads and page-level replies included in the export | Markdown and most HTML exports drop comments entirely, losing the reasoning behind a decision. |
| Page properties and metadata | Author, created and modified dates, labels, tags | Metadata is what lets you re-sort and re-file a rebuilt wiki instead of facing one flat pile. |
| Space and scope selection | Whether you can export the whole instance, or only space by space | A per-space-only export turns a full backup into dozens of manual steps nobody keeps up. |

The non-obvious loss is almost never the page text. It is the comment threads, page properties, and archived content that quietly do not travel, so open the export and check for them by name rather than trusting that "everything" came out.

## Group 2: Format And Portability — Can You Read It Elsewhere

An export is only portable if something other than the original tool can open it. Prefer open, text-based formats over a proprietary archive that only re-imports into the same product.

| Check | What to look for | Why it matters |
|---|---|---|
| Export format | Markdown or clean HTML per page, over a proprietary bundle | Markdown and HTML stay readable in any editor for years; a vendor-specific archive is only useful if that vendor still exists and still imports it. |
| Re-import path | A documented import into at least one other wiki, not just the same product | An export that only restores into the tool you are trying to leave is lock-in wearing a backup's clothes. |
| Encoding and special content | UTF-8 text, and how code blocks, tables, and math render after export | Non-obvious breakage hides in tables, code fences, and accented characters common in European content. |
| Machine readability | Whether the export is folders of files an agent or script can parse | Flat, text-based files are what let an AI agent or migration script read the knowledge base without the wiki's API. |
| Format stability | That the format is a published standard, not an undocumented dump | An undocumented JSON dump is portable in theory and unusable in practice without weeks of parsing. |

Markdown is the safest target for text, but it is not lossless: a Markdown export typically preserves page bodies while dropping comment threads, page permissions, and often the version history. Choose it with open eyes, and keep a second export in the tool's native format if you might ever re-import into the same product.

## Group 3: Structure, Links And History — What Breaks On Export

The content can survive while the shape of it does not. A knowledge base is valuable partly because of how pages nest and cross-reference; check that this survives the export.

| Check | What to look for | Why it matters |
|---|---|---|
| Page hierarchy | Parent/child nesting preserved as folders or a manifest | A flattened export of hundreds of pages loses the tree that made anything findable. |
| Internal links | Cross-page links rewritten to work in the export, not left pointing at live URLs | Internal links that still point at the old hosted instance break the moment that account closes. |
| Version history | Whether prior revisions export, or only the current version | Losing history means losing who changed what and when — and any ability to roll back a bad edit. |
| Permissions and access | Whether page- and space-level permissions are captured anywhere | Almost no export carries permissions, so a restore can silently expose a locked-down space to everyone. |
| Redirects and slugs | Stable page identifiers or paths that survive re-import | Changed slugs break every bookmark, deep link, and any agent that referenced a page by URL. |

Permissions are the most dangerous silent loss. Exports rarely include them, so a wiki restored from backup often comes back open to all — which turns a recovery into a data exposure if a space held HR notes, contracts, or customer detail. Record your permission structure separately so you can re-apply it after any restore.

## Group 4: Backup Cadence And Storage — Where Copies Live

One manual export from last quarter is not a backup strategy. ENISA guidance for small organisations stresses regular backups kept separate from the primary system and protected from the same failure; apply that to your wiki.

| Check | What to look for | Why it matters |
|---|---|---|
| Cadence | An automated schedule matched to how fast the wiki changes | A daily-edited wiki backed up quarterly can lose three months of documentation in one incident. |
| Separate location | Copies stored outside the wiki's own account and provider | A backup living only inside the same SaaS account disappears with it if the account is closed or compromised. |
| Retention and versions | Several dated copies kept, not one file overwritten each run | If a bad edit or deletion is only noticed weeks later, you need an older copy to go back to. |
| Automation vs manual | A scripted export via API or scheduled job, not a person remembering | A backup that depends on someone clicking export every Friday fails the first busy Friday. |
| Access to the copies | Who can reach the backups, and whether they are encrypted at rest | Backups are a full copy of your knowledge base; they need at least the protection the live wiki has. |

For a hosted wiki with no built-in scheduled export, a small scheduled job hitting the vendor's API is usually the difference between a real cadence and good intentions. Keep at least one copy on infrastructure the vendor does not control.

## Group 5: Restore And Recovery Testing — Prove It Works

An untested backup is a guess. The only way to know your export is usable is to restore it somewhere and look at the result before you ever need to.

| Check | What to look for | Why it matters |
|---|---|---|
| Real restore test | Import a recent export into a fresh instance or a competing wiki | The first time you discover an export is broken should not be during an outage. |
| Fidelity check | Compare restored pages, links, images, and hierarchy against the original | An import that "succeeds" but flattens the tree or breaks images has not actually recovered anything. |
| Time to recover | Roughly how long a full restore takes, start to usable | Knowing it is an afternoon versus a week changes how you plan around a vendor outage. |
| Restore runbook | A written sequence someone other than the author can follow | Recovery under pressure needs steps, not the memory of the person who happens to be on holiday. |
| Cadence of the test | A restore rehearsed on a schedule, not once at setup | Wikis and export formats change; a restore that worked last year may quietly have stopped. |

The cheapest useful test is importing last week's export into a free tier of a different wiki and spending twenty minutes clicking around. That single exercise surfaces most of the losses the earlier groups warn about — and it is the step almost everyone skips.

## Group 6: Personal Data And Processor Diligence — GDPR For A Team Wiki

Internal wikis routinely hold personal data: employee details, meeting notes with named people, customer specifics in support runbooks. That brings the export and the hosting vendor into scope for EU data-protection duties.

| Check | What to look for | Why it matters |
|---|---|---|
| Personal data in the wiki | Where employee and customer personal data actually sits in your pages | You cannot handle a deletion or access request for content you have not mapped. |
| Data portability | Whether the export supports responding to Article 20 portability and access rights | GDPR gives data subjects a right to their data in a structured, commonly used, machine-readable format. |
| DPA with the vendor | A data processing agreement covering the hosted wiki provider | The vendor storing your wiki is a processor; EDPB guidance for SMEs frames the controller's duty to have an agreement in place. |
| Subprocessors and hosting | Where the wiki and its backups are hosted, and who else touches the data | A backup shipped to a third region can quietly move EU personal data to a new processor. |
| Backup deletion | Whether personal data can be removed from old backups when required | Retention duties and deletion requests apply to your backup copies, not only the live wiki. |

Under the GDPR, data-subject rights to access and portability apply to personal data held in a knowledge base just as they do in a CRM; the export path is part of how you would actually satisfy them. This is diligence to perform and document, not a compliance certificate this page can grant.

## A Worked Export Test

Use these questions against one representative space to grade any wiki's real portability. If several answers land in the right column, treat the export as partial and plan around what it loses.

| Question about the export | Portable enough | Treat as partial or at-risk |
|---|---|---|
| Are attachments real files in the archive? | Yes, images and PDFs included | No, links point back to the live wiki |
| Do comments and page history come out? | Yes, or captured in a second export | No, only current page text |
| Does the page tree survive? | Yes, as folders or a manifest | No, flattened into one level |
| Can another tool import it? | Yes, tested into a second wiki | No, re-imports only into the same product |
| Where do backups live? | Outside the vendor's account | Only inside the same SaaS account |
| Have you restored one? | Yes, within the last few months | No, never tested |

A practical baseline for a small team: schedule an automated export in a portable format to storage the wiki vendor does not control, keep several dated copies, record your permission structure separately, and rehearse a restore into a different wiki once or twice a year. Everything else is refinement on top of those five habits.

## The Verdict

A knowledge base is exported and backed up well enough when a real export brings out the pages, attachments, and metadata you expected, the format is portable text another tool can read, the page tree and links survive, copies land automatically in a location the wiki vendor does not control, you have actually restored one and checked its fidelity, and you know where personal data sits and that a DPA covers the host. None of that is proven by an export button; it is proven by opening the archive and restoring it. Test it before you trust it — an untested backup and an unopened export are the two most common ways a European SMB loses the documentation its people and agents depend on. This is operational guidance, not legal advice.

## Related Pages

- Compare wikis built for portability and control in the [knowledge base category](/categories/knowledge-base/).
- Make the exported content usable by machines with the guide to an [agent-readable knowledge base](/guides/agent-readable-knowledge-base/).
- Put export and restore inside broader diligence with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
- See how backup and recovery fit a whole stack in the [resilient software stack for SMBs](/guides/resilient-software-stack-smb/).
- For portable, agent-friendly wiki options, review the [Slite profile](/tools/slite/) and the [Nuclino profile](/tools/nuclino/); if you are exporting away from a heavier tool, see the [Confluence profile](/tools/confluence/).
