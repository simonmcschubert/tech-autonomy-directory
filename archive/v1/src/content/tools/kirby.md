---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_kirby
layout: layouts/article.njk
eyebrow: Tool Profile
title: Kirby
summary: A German-made, flat-file (no database) CMS you self-host, assessed for European SMBs through data portability, control, jurisdiction, and agent-governance trade-offs, and honest about being proprietary paid software rather than open source.
best_for: Developer-led teams or agencies that want a fast, file-based CMS they fully control, with near-total content portability and a German (EU) vendor, and can build and host the site themselves.
avoid_if: You want a free open-source CMS, a hosted no-code editor, or a large plugin marketplace, and have no developer to build and maintain templates.
permalink: false
source_ids:
  - source_kirby_overview_2026_07
seo:
  primary_query: Kirby review
  secondary_queries:
    - Kirby CMS flat file review
    - Kirby CMS self hosted
    - Is Kirby CMS open source
  search_intent: comparison
  target_question: Is Kirby a good CMS for European SMBs?
  direct_answer: >-
    Kirby is worth shortlisting for European SMBs with a developer or agency that wants a fast, self-hosted, flat-file CMS from a German (EU) vendor, with content stored as plain text files you can copy, version-control, and migrate freely. The catch: it is proprietary, paid per-site software (not open source), so production use needs a license, and building the site requires PHP/template work.
  schema_type: SoftwareApplication
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    Kirby is a proprietary, flat-file CMS made by Content Folder GmbH & Co. KG in Neckargemünd, Germany. It stores content as plain text files with no database, giving unusually strong data portability, and you self-host it, so you control residency and are the data controller. It is not open source: the source is on GitHub but production sites need a paid one-time per-site license (Basic €99, Enterprise €349), free for development, personal use, and students/educators/nonprofits on request.
  follow_up_questions:
    - Is Kirby open source or proprietary?
    - How much does a Kirby license cost?
    - How do you get your content out of Kirby?
    - What should European SMBs verify before using Kirby with personal data?
---

## Short Answer

Kirby is a flat-file CMS: it stores every page as plain text files in a folder on disk, with no database at all. That is its defining trait and, for a European SMB weighing control and portability, its biggest draw. Content is trivially portable, you self-host on infrastructure you pick, and the vendor is German. It ships a clean Vue.js editing Panel for clients and a fully custom PHP front end for developers.

The honest catch is licensing. Kirby is not open source. Its source code is public on GitHub, but that is source-available, not an open-source licence: running Kirby on a public production site requires a paid, one-time per-site licence from the German vendor. Development, local, and private installs are free, and students, educators, and nonprofits can request free licences, but for a normal business website you pay per site.

## Best For

Developer-led teams and agencies that want a fast, file-based CMS they fully control and can build themselves. Kirby is strongest when you value plain-text content you can copy, diff, and put in git, and when an EU (German) vendor and self-hosted residency matter to you. The Panel gives non-technical editors a pleasant interface once a developer has built the blueprints and templates.

Pricing signal: Kirby uses a one-time, per-site licence with no subscription, at a low relative tier. Basic is €99 per site (about €79 with the current promotion) for individuals and small teams under €1M revenue; Enterprise is €349 per site (about €279 promo) with no revenue limit. A licence covers three years of updates; after that you keep what you have or pay a smaller upgrade fee. Verify current prices on the vendor's buy page before budgeting.

## Avoid If

You want a genuinely free, open-source CMS, or you need a hosted no-code product where you never touch code or servers. Kirby is proprietary paid software, and building a site is a PHP/template development project, so a team with no developer and no agency will struggle. If you want a huge plugin marketplace and one-click hosted publishing, WordPress or Ghost fit better; if you want an open-source headless API-first backend, Strapi or Payload are closer.

Note also that there is no built-in audit log and no OAuth, and self-hosting means you own updates, backups, and security patching. For a large editorial team needing fine-grained governance and hosted operations, Kirby's do-it-yourself model is a cost, not a saving.

## Agent Fit

Delegatable actions: an agent can create and update pages through the REST API (authenticating via session or HTTP Basic auth over HTTPS) or via the Kirby CLI, and, because content is plain text files, it can also stage content edits as a git commit for review before they touch the live directory. Both work well for scoped, repeatable tasks like publishing structured entries or bulk-updating fields, ideally in a staging install first.

Human approval trigger: require a person to sign off before deleting pages or files, before changing user roles or permissions in the Panel, and before publishing to production. Those are the actions where an agent can cause data loss or expose unpublished content, so they belong behind an explicit gate.

Audit and recovery: Kirby has no built-in audit log, so accountability for automated changes rests on git history and server logs, keep content in version control precisely for this reason. Recovery is a real strength: because content is plain files, reverting a bad run is a git revert or a file-level restore from backup rather than a database operation.

Agent readiness verdict: adequate for developer-supervised, git-backed automation on structured content, but weak on native governance (no OAuth, no audit log), so never run unsupervised production writes without version control and a human approval step.

## GDPR And Data Handling

- **Vendor jurisdiction:** Kirby is made and licensed by Content Folder GmbH & Co. KG (formerly Bastian Allgeier GmbH), Böhmer Weg 22, 69151 Neckargemünd, Germany. The vendor is EU-based, but note it licenses software to you; it does not host your site.
- **EU data region:** because Kirby is self-hosted with no vendor cloud or database, the data region is wherever you host it. Host in EU infrastructure and your content and any personal data stay in the EU; document where the server, files, and backups physically sit.
- **DPA:** no vendor DPA was found, and that is expected here, the vendor does not process your site's data. The relevant DPA is the one with your chosen hosting provider; put that in place before handling personal data.
- **Subprocessor list:** not applicable to a self-hosted install and none published by the vendor for your data; your subprocessors are effectively your host and any third-party services your templates or plugins call. Confirm those yourself.
- **Most important diligence action:** pick and contract an EU hosting provider with a DPA, then treat backups, updates, and access control as your own responsibility, because self-hosting moves all of that onto your team.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting a German-made flat-file CMS gives strong control over residency, export, and lock-in through data portability and jurisdiction, but you own the operational duties that come with running your own server.

## Alternatives

- [Strapi](/tools/strapi/) — an open-source, self-hostable headless CMS with a REST/GraphQL API if you want a free-to-run, API-first backend rather than a paid flat-file CMS.
- [WordPress](/tools/wordpress/) — the mainstream open-source CMS with a vast plugin and hosting ecosystem if you want no-code publishing and breadth over file-based portability.
- [Ghost](/tools/ghost/) — an open-source, publishing-focused CMS if editorial content and newsletters, not custom site-building, are the centre of gravity.
- [Payload](/tools/payload/) — a code-first, open-source headless CMS for teams that want TypeScript-native modelling and self-hosting without a per-site licence.
- See the [scoring methodology](/methodology/) behind these judgments.
