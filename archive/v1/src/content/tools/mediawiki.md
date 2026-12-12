---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_mediawiki
layout: layouts/article.njk
eyebrow: Tool Profile
title: MediaWiki
summary: The open-source wiki engine behind Wikipedia, assessed for European SMBs through control, GDPR, recovery, lock-in, and agent-governance trade-offs.
best_for: Teams running a large or public knowledge base that can own self-hosting, upgrades, backups, and access reviews.
avoid_if: Small teams that want a polished internal docs SaaS with low admin overhead.
permalink: false
source_ids:
  - source_mediawiki_overview_2026_06
seo:
  primary_query: MediaWiki review
  secondary_queries:
    - MediaWiki for small business
    - MediaWiki self hosted knowledge base
    - MediaWiki GDPR
  search_intent: comparison
  target_question: Is MediaWiki a good knowledge base tool for European SMBs?
  direct_answer: >-
    MediaWiki is a strong fit for European SMBs running a large or public
    knowledge base, and overkill for a small internal docs need. It is
    GPL-2.0-or-later software stewarded by the US Wikimedia Foundation, with no
    official managed cloud, so you self-host and control EU data residency.
    Expect heavy admin and a dated default interface in exchange for proven
    scale.
  schema_type: SoftwareApplication
  last_updated: 2026-06-28
aeo:
  answer_summary: >-
    MediaWiki is the battle-tested, self-hosted wiki engine behind Wikipedia:
    excellent for large or public knowledge bases, but heavy on admin and dated
    by default. You own hosting, upgrades, backups, and EU residency, and its
    strong Action/REST API makes it workable for governed agent use.
  follow_up_questions:
    - What is MediaWiki best for?
    - Is MediaWiki self-hostable and good for European SMBs?
    - How portable is MediaWiki content if I want to leave?
    - What should European SMBs verify before putting personal data in MediaWiki?
---

## Practical Take

MediaWiki is the right call for a European SMB that needs a large, public, or heavily cross-linked knowledge base and has someone who can own the infrastructure. It is the wrong call for a five-person team that just wants tidy internal docs. The same engine that runs Wikipedia is overkill for a handful of how-to pages, and you feel that weight in the admin work.

It is open-source software under [GPL-2.0-or-later](https://www.mediawiki.org/wiki/Copyright), first released in 2002 and now coordinated by the US-based Wikimedia Foundation with a large volunteer community. There is no official managed cloud for general use, so you self-host on PHP and a database (MySQL/MariaDB, PostgreSQL, or SQLite). That means you decide where the data lives, and you also carry the upkeep.

## Best For

Teams running a knowledge base that needs to scale: thousands of articles, public access, heavy linking, fine-grained page histories, and a long content lifespan. MediaWiki is battle-tested at a scale almost no SMB will ever reach, so it rarely breaks under content volume. It suits organisations that can put one technically confident person in charge of hosting, upgrades, backups, and access reviews.

Pricing signal: the software is free. There are no seats or per-operation metering. Your real cost is operations — a VPS or managed database, upgrade time, backup storage, and the admin hours to keep extensions and security patches current. Cheap to license, not cheap to run.

## Avoid If

Small teams that want a polished internal docs SaaS. The default interface looks dated next to modern knowledge tools, and editors must learn wikitext, MediaWiki's own markup, before they are productive. If nobody is clearly accountable for patching, access reviews, and restore testing, unmanaged self-hosting becomes more risk than a well-governed hosted tool.

Setup burden requires admin ownership: install PHP and a database, configure LocalSettings.php, pick and vet extensions, and keep the runtime patched. The non-obvious trade-off is that MediaWiki's power and scale come bundled with that ongoing admin weight plus a wikitext learning curve — strengths a small internal wiki will never use but still has to maintain.

Lock-in is moderate and mostly favourable. Content exports as XML dumps (Special:Export, dumpBackup.php) and wikitext, and imports cleanly into another MediaWiki instance; a full move also needs the database dump, the images directory, and LocalSettings.php. The caveat: wikitext is MediaWiki-specific markup, so migrating off MediaWiki to a different platform means converting that markup, not just copying files.

## Agent Fit

Delegatable actions: through the [Action and REST APIs](https://www.mediawiki.org/wiki/API:Main_page), an agent can draft or update pages from approved source notes, and tag or list stale and duplicate articles for human cleanup, when credentials and target namespaces are tightly scoped. Keep early automation writing to a staging namespace or draft state rather than straight into production articles.

Human approval trigger: require approval before publishing or editing public-facing pages, changing permissions, or deleting pages and sections. That boundary keeps MediaWiki useful for acceleration without letting an agent quietly rewrite or remove institutional knowledge.

Audit and recovery: after a bad run, use the per-page revision history and recent-changes log to find every edit the agent made, revert affected revisions, and check user-rights and deletion logs. If pages were deleted, restore via undelete or from a tested database backup, then narrow the agent's account permissions before re-enabling the workflow.

Agent readiness verdict: strong. The Action API and REST API give stable, well-documented action surfaces for reads, edits, search, and moves, and full revision history makes most agent edits reversible — but logging discipline and recovery still depend on how you operate the instance.

## GDPR And Data Handling

- **Vendor jurisdiction:** the project is coordinated by the Wikimedia Foundation, a US-based 501(c)(3) non-profit, with community governance. There is no commercial vendor selling you the software; if you buy third-party managed hosting or support, that provider becomes the contracting entity to vet.
- **EU data region:** entirely buyer-controlled. Because MediaWiki is self-hosted with no official vendor cloud, EU residency is whatever your deployment chooses.
- **DPA:** not found, and not applicable to the project itself — self-hosting makes you the data controller, so there is no upstream processor agreement to sign. Get a DPA from any managed-hosting provider you use.
- **Subprocessor list:** not found, for the same reason; the project operates no cloud subprocessors. Confirm subprocessors with any hosting or support provider.
- **Most important diligence action:** decide and document the hosting region, backup location, an export/restore test, and who owns security patching before you put personal data into the wiki.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands, but it also makes you the controller, so backups, patching, access reviews, and retention handling are your responsibility.

## Alternatives

- Consider a managed knowledge-base SaaS when admin capacity, not control, is the real bottleneck and the team wants a modern editing experience out of the box.
- Consider a lighter self-hosted wiki or docs tool when MediaWiki adds far more platform surface than a small internal knowledge base needs.
- See the [scoring methodology](/methodology/) behind these judgments.
