---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_edpb_transfer_tools_recommendations_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
layout: layouts/article.njk
eyebrow: Guide
title: Data Residency vs Vendor Jurisdiction
summary: Data residency is where your data is stored; vendor jurisdiction is whose legal system governs the company that controls the service. They are independent, and confusing them is the most common mistake in SMB software diligence.
permalink: /guides/data-residency-vs-vendor-jurisdiction/
seo:
  primary_query: data residency vs jurisdiction
  secondary_queries:
    - data residency vs data sovereignty
    - EU hosting vs EU vendor
    - does EU hosting mean EU jurisdiction
  search_intent: how_to
  target_question: What is the difference between data residency and vendor jurisdiction?
  direct_answer: >-
    Data residency is where your data is physically stored and processed — the
    region. Vendor jurisdiction is which legal system governs the company that
    controls the service. They are independent: EU-hosted data can still sit
    under a non-EU vendor's jurisdiction, and an EU vendor can store data
    outside the EU. Check both before signing.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    Residency is a location question (where data lives); jurisdiction is a
    control question (whose law governs the vendor). EU hosting does not remove
    jurisdiction exposure, and an EU vendor does not guarantee EU storage —
    verify each separately.
  follow_up_questions:
    - Does EU hosting mean my vendor is under EU jurisdiction?
    - Is data residency the same as data sovereignty?
    - What should I check for international data transfers?
---

## What Is The Difference Between Data Residency And Vendor Jurisdiction?

**Data residency** is *where* your data is stored and processed — the geographic region of the servers, backups, support access, and logs. **Vendor jurisdiction** is *whose legal system* governs the company that controls the service — its legal home, its parent, and the laws that can compel it to act on data it controls. They are independent variables, and treating one as a proxy for the other is the most common mistake in SMB software diligence.

EU-hosted data can still sit under a non-EU vendor's jurisdiction: a US-headquartered vendor running an EU region is still a US company, with the lawful-access exposure that carries. The reverse is also true: an EU-based vendor can store, back up, or support your data outside the EU. Residency answers a location question; jurisdiction answers a control question. You have to verify each on its own.

## Why Does This Distinction Matter For A European SMB?

It matters because the two questions land in different parts of your risk and your contract, and a vendor's marketing usually answers only the easy one.

- **Contracts and accountability.** Jurisdiction shapes who you actually contract with, where disputes are heard, and which legal system can reach the vendor. An EU entity to sign with is a different relationship from a non-EU parent that holds the keys.
- **Lawful-access exposure.** A vendor governed by a non-EU jurisdiction may face legal demands to produce data it controls, regardless of where that data physically sits. EU hosting reduces some location-based risk but does not, on its own, place the controlling company outside that reach.
- **International transfers.** When personal data moves outside the EU/EEA — including for support, backups, or subprocessing — EU transfer guidance expects you to identify the transfer and the safeguards behind it. The European Data Protection Board's transfer-tools recommendations describe how organisations are expected to assess and document such transfers. We point you to that framework; we do not give legal advice, and you should confirm your obligations with a qualified adviser.

The practical upshot: "our data is in Frankfurt" answers residency and tells you nothing about jurisdiction. Both belong on your checklist.

## How Do The Four Cases Compare?

Hosting region and vendor jurisdiction combine into four cases. Each carries a different diligence implication — none is automatically disqualifying, and none is automatically safe.

| Vendor jurisdiction | Hosting / data region | Practical diligence implication |
|---|---|---|
| EU vendor | EU hosting | Lowest residency-and-jurisdiction friction, but still read the DPA and subprocessor list — an EU vendor can use non-EU subprocessors for support, analytics, or backups. |
| EU vendor | Non-EU hosting | EU entity to contract with, but data leaves the region. Treat as an international transfer: identify the destination, the safeguards, and which functions (storage, backup, support) cross the border. |
| Non-EU vendor | EU hosting | The common "EU region" case. Residency is addressed, jurisdiction is not — the controlling company remains under non-EU law and possible lawful-access demands. Verify the contracting entity, parent, and lawful-access posture. |
| Non-EU vendor | Non-EU hosting | Both location and control sit outside the EU. Highest diligence load: international transfer assessment, contracting entity, subprocessors, and a clear-eyed read of whether the data sensitivity justifies it. |

The case most teams get wrong is the third one. An "EU data centre" badge feels like a complete answer, so the jurisdiction question never gets asked.

## What Should You Actually Check?

Keep it to evidence you can point at, dated, and re-confirm. For each tool that will hold real data:

- **Active data region by plan** — not just the marketing region. Confirm it covers primary storage *and* backups, support access, and logs, because those often live elsewhere than the headline region. Check the region tied to *your* plan, since free and lower tiers sometimes differ.
- **Vendor legal home and parent** — the contracting entity, its country, and any non-EU parent or owner that ultimately controls the company.
- **Subprocessors** — a named, dated subprocessor list, with the jurisdiction and function of each. A subprocessor is another party that touches your data and another jurisdiction in the chain.
- **Transfer terms** — for any non-EU processing (including support and backups), the documented transfer mechanism and safeguards the vendor relies on.

If you can answer those four with dated evidence rather than a badge, you have separated residency from jurisdiction properly.

## What This Guide Does Not Claim

- This is **not legal advice**, a GDPR-compliance certification, or a transfer assessment. It explains a distinction so you can ask better questions and gather evidence; confirm obligations with a qualified adviser.
- **EU hosting alone does not remove jurisdiction questions.** Location and control are separate, and a non-EU vendor remains under its own law wherever it stores data.
- Vendor terms, regions, parents, and subprocessors change. Date every answer and re-confirm the highest-stakes ones before you sign and periodically after.

## Related Pages

- [Software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/) — the full diligence checklist that puts residency and jurisdiction in context.
- [How we score software sovereignty fit](/guides/software-sovereignty-score/) — why we score residency and jurisdiction as separate signals.
- [Vendor diligence checklist for European SMBs](/guides/vendor-diligence-checklist-european-smb/) — the contracting, subprocessor, and transfer questions to ask a vendor.
- [Digital sovereignty software stack for European SMBs](/guides/digital-sovereignty-software-stack-smb/) — the distinction applied across a full stack.
