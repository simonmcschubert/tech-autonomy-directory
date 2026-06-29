---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_owncloud
layout: layouts/article.njk
eyebrow: Tool Profile
title: ownCloud
summary: A long-established self-hostable file sync and share platform now rebuilt as the Apache-2.0 Infinite Scale, with a German managed option but a US-owned commercial vendor since the Kiteworks acquisition.
best_for: European SMBs that want self-hostable file sync and share they control, and have someone to own servers, backups, and restore tests.
avoid_if: Teams that want a fully managed workspace suite, or that need the vendor itself to be EU-owned rather than just EU-hostable.
permalink: false
source_ids:
  - source_owncloud_overview_2026_06
seo:
  primary_query: ownCloud review
  secondary_queries:
    - ownCloud Infinite Scale review
    - ownCloud self hosted file sharing
    - ownCloud for small business
  search_intent: comparison
  target_question: Is ownCloud a good file storage tool for European SMBs?
  direct_answer: >-
    ownCloud is worth shortlisting for European SMBs that want self-hostable file sync and share and have someone to run it. The current product, Infinite Scale, is Apache-2.0 and stores plain files you can move out. The real catch is ownership: ownCloud GmbH is German but now owned by US-based Kiteworks, so weigh that against self-hosting, the German managed option, or the independent OpenCloud fork.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    ownCloud is a mature, self-hostable file sync and share platform; its current Infinite Scale build is Apache-2.0 and stores plain files, but the commercial vendor is now US-owned by Kiteworks, so self-host, use the German managed option, or look at the OpenCloud fork if EU ownership matters.
  follow_up_questions:
    - What is ownCloud best for?
    - Is ownCloud still a German company after the Kiteworks acquisition?
    - What is the difference between ownCloud Infinite Scale and OpenCloud?
    - Where is ownCloud's managed cloud data stored?
---

## Short Answer

ownCloud is a mature self-hostable file sync and share platform: shared drives, sync clients, file links, and team spaces you can run on your own infrastructure. The original PHP server launched in 2010; the current product is ownCloud Infinite Scale (oCIS), a Go rewrite released under the Apache-2.0 licence that stores files as plain files on disk. For a European SMB, the appeal is straightforward file collaboration that can stay inside infrastructure you control. The real catch is ownership: ownCloud GmbH is based in Germany but was acquired by US-based Kiteworks in November 2023, and much of the original Infinite Scale engineering team then left to found the German [OpenCloud](/tools/opencloud/) fork. So "German file storage" no longer describes the commercial vendor cleanly.

## Best For

European SMBs that want file sync and share they actually control: on-premises shared storage, desktop and mobile sync, and external links without handing the whole workspace to a hyperscaler. Self-hosting Infinite Scale keeps files inside infrastructure you choose, and the managed ownCloud.online service is hosted in Germany if you want EU residency without running servers. Because files are stored as plain files, your exit path is unusually clean for this category.

Pricing signal: the Community edition is free and open source with unlimited users. Standard and Enterprise are on-premises subscriptions with a 25-user minimum and quote-only pricing (legacy listings put Enterprise near €12 per user per month). Education and large deployments are advertised "starting at €1.85/user/year" by custom quote. The free licence is a control signal, not a total-cost verdict once you count hosting, backups, and admin time.

## Avoid If

Teams that want a fully managed productivity suite with documents, mail, and chat in one bill, or that have nobody to own updates, access reviews, and restore tests. Unmanaged self-hosting can create more risk than a well-governed SaaS. Also avoid it if your sovereignty requirement is that the *vendor* be EU-owned, not merely that the data can sit in the EU: the Kiteworks acquisition makes the commercial entity US-owned, which can matter for CLOUD Act exposure even with German hosting. In that case the independent [OpenCloud](/tools/opencloud/) fork or [Nextcloud](/tools/nextcloud/) is the closer fit.

Setup burden is medium to high for self-hosting: Infinite Scale is a microservices stack to deploy, monitor, upgrade, and back up. Lock-in is low on files (they are plain files) but real on shares, versions, and configuration, which live in server state a naive copy will miss.

## Agent Fit

Delegatable actions: an agent can use the WebDAV and OCS APIs to file incoming documents into agreed spaces and to audit external share links, flagging stale or overly broad shares for review. Both work against scoped credentials and a defined set of spaces, so keep the agent off shared root folders and prefer report-and-queue over direct deletion.

Human approval trigger: require a person to sign off before the agent deletes files, removes a space, or creates or widens an external/public share link. Sharing changes are exactly where an automated helper can quietly leak data, so that boundary is non-negotiable.

Audit and recovery: Infinite Scale exposes an event-history (gRPC) service and per-file version history, so you can trace what changed and roll individual files back. After a questionable run, review recent share activity and versions, restore affected files from a tested backup of the storage backend plus config, and narrow the agent's permissions before re-enabling it. Note that audit-log depth depends on edition and configuration, so confirm what your deployment actually records.

Agent readiness verdict: adequate for scoped filing and share-hygiene tasks given the clean file model and real APIs, but limited for autonomous production work until you have tested the permission model, logging, and a full restore on your own deployment. There is no native webhook surface, so event-driven automation leans on the APIs or external tooling.

## GDPR And Data Handling

- **Vendor jurisdiction:** ownCloud GmbH, Regensburg, Germany, but acquired by Kiteworks (San Mateo, California, USA) in November 2023, so the commercial vendor is US-owned. The Infinite Scale code is Apache-2.0 and forkable independent of the vendor.
- **EU data region:** self-hosting keeps data wherever you deploy it, including the EU; the managed ownCloud.online service is hosted in Germany. US ownership of the vendor is a separate consideration from where files physically sit.
- **DPA:** the privacy statement documents data-processing agreements (e.g. with Google and HubSpot for website services) and references the EU-US Data Privacy Framework; request a DPA covering your specific managed-service or support arrangement before processing personal data.
- **Subprocessor list:** no single consolidated subprocessor page was found; individual processors appear in the privacy statement. Ask for the current list for whichever service you buy.
- **Most important diligence action:** decide whether vendor ownership matters to you. If EU vendor control is the requirement, self-host or evaluate [OpenCloud](/tools/opencloud/); if EU residency alone suffices, get the German managed-service DPA, hosting region, and subprocessor list in writing.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but makes your team responsible for backups, patching, and access reviews.

## Alternatives

- [OpenCloud](/tools/opencloud/) — the independent Apache-2.0/AGPL fork of Infinite Scale by Germany's Heinlein Group; the closest match if you want the same architecture from an EU-owned vendor.
- [Nextcloud](/tools/nextcloud/) — the larger ownCloud sibling project with a broader app ecosystem (docs, calendar, chat) and a German vendor, if you want more than file sync and can manage more surface.
- [Seafile](/tools/seafile/) — a self-hostable sync-and-share alternative focused on fast, reliable file sync if you do not need the wider collaboration features.
- See the [scoring methodology](/methodology/) behind these judgments.
