---
status: online
content_type: category_guide
tags:
  - categoryContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_edpb_controller_processor_guidelines_2026_06
  - source_edpb_transfer_tools_recommendations_2026_06
  - source_matomo_overview_2026_06
  - source_plausible_community_edition_overview_2026_06
  - source_umami_overview_2026_06
  - source_posthog_overview_2026_06
  - source_countly_community_overview_2026_06
  - source_open_web_analytics_overview_2026_06
category_id: category_web_analytics
title: Privacy-Friendly Web Analytics for European SMBs
summary: "Choose web analytics by what it collects and where it sends it: jurisdiction, EU hosting or self-hosting, cookie and consent posture, data ownership, export, and whether you can answer a data request."
permalink: false
seo:
  primary_query: best privacy-friendly web analytics
  secondary_queries:
    - Google Analytics alternative for Europe
    - cookieless web analytics
    - self-hosted web analytics
    - GDPR compliant analytics
  search_intent: best_tools
  target_question: What is the best privacy-friendly web analytics tool for a European SMB?
  direct_answer: >-
    For most European SMBs, Plausible or Umami are the strongest privacy-friendly
    defaults: lightweight, cookieless, and self-hostable, with EU vendors. Choose
    Matomo when you need full-featured analytics with EU cloud or self-hosting,
    and PostHog when product analytics and an EU region matter more than a light
    footprint.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    Pick web analytics by what it collects and where it sends visitor data, not
    by feature count. Cookieless, EU-hosted, or self-hosted tools reduce consent
    burden and jurisdiction exposure, but you still own data minimisation,
    retention, and the ability to answer a data request.
  follow_up_questions:
    - Which web analytics tool is the best privacy-friendly default for European SMBs?
    - Can I avoid a cookie banner with privacy-friendly analytics?
    - Should I self-host my analytics?
    - Is Google Analytics a problem for European SMBs?
---

## Short Answer

For most privacy-conscious European SMBs, start with [Plausible Community Edition](/tools/plausible-community-edition/) or [Umami](/tools/umami/): both are lightweight, cookieless, open-source analytics you can self-host, from EU-aligned vendors (Plausible is Estonian), which keeps visitor data under your control and usually avoids the cookie-consent banner. Choose [Matomo](/tools/matomo/) when you need full-featured analytics — funnels, segments, goals — available as EU-hosted Matomo Cloud or free self-hosted software. Choose [PostHog](/tools/posthog/) when product analytics (events, funnels, session insight) matter more than a light footprint, using its EU cloud in Frankfurt. [Countly Community](/tools/countly-community/) and [Open Web Analytics](/tools/open-web-analytics/) round out the self-hosted options.

This page is not legal advice and does not certify GDPR compliance. Web analytics is where many SMBs unknowingly send visitor data — including behaviour that can be personal data — to a US vendor, which is exactly the transfer that has drawn European scrutiny. Privacy-friendly tools reduce that exposure, but they do not remove your responsibility for data minimisation, retention, a lawful basis, and answering data-subject requests. Treat the choice as a data-collection decision, not just a reporting one. The scores behind these picks come from the [directory methodology](/methodology/).

## Best Web Analytics By Sovereignty Trade-Off

| Buyer need | Best shortlist | Main control trade-off |
|---|---|---|
| Lightweight, cookieless site analytics | Plausible CE, Umami | Minimal data, often no consent banner; fewer deep-dive features. |
| Full-featured analytics with EU cloud or self-host | Matomo | Rich features and EU options; heavier to self-host well. |
| Product analytics with events and funnels | PostHog | Deep product insight, EU region in Frankfurt; collects more data. |
| Self-hosted product/web telemetry | Countly Community | First-party telemetry you control; you run the stack. |
| Fully self-hosted, own-everything analytics | Open Web Analytics | Complete data ownership; older stack, full operational burden. |

## What Sovereignty Means In Web Analytics

For web analytics, sovereignty is whether you control what visitor data is collected and where it is sent.

Check:

- Vendor jurisdiction and whether visitor data leaves the EU; this is the core issue with US-based analytics.
- EU data region or a self-hosting path that keeps data first-party.
- Cookie and consent posture: cookieless, anonymised analytics can reduce or remove the consent-banner requirement, but confirm against your configuration.
- Data minimisation: collecting less is both a privacy and a compliance advantage.
- Retention controls, so visitor data is not kept indefinitely.
- Export and ownership: can you take your historical data with you?
- Data-subject requests: can you locate and delete an individual's data if asked?

The goal is analytics that is sovereign enough that you are confident about what you collect, where it goes, and that you could answer a regulator or a visitor about it.

## Recommended Starting Point

Start with [Plausible Community Edition](/tools/plausible-community-edition/) or [Umami](/tools/umami/) if you want clean, privacy-first site metrics. Both are lightweight and cookieless, self-host on a small database, and are designed to collect minimal data — which often means no cookie banner and a simple compliance story. Plausible's Estonian origin and Umami's MIT licence make them easy sovereign-enough defaults.

Pick [Matomo](/tools/matomo/) when you need the depth of a full analytics suite — goals, funnels, segments, e-commerce — with the choice of EU-hosted Matomo Cloud or free self-hosting. Pick [PostHog](/tools/posthog/) when your questions are about product behaviour rather than page views: events, funnels, and session insight, with a dedicated EU cloud in Frankfurt and a generous free tier. Note that product analytics inherently collects more granular data, so the minimisation and retention questions matter more. [Countly Community](/tools/countly-community/) and [Open Web Analytics](/tools/open-web-analytics/) are the fully self-hosted alternatives.

The non-obvious part: the privacy win in analytics comes from collecting less, not just hosting it in the EU. A self-hosted product-analytics tool that records every event, full IPs, and individual sessions can carry more personal-data risk than a cookieless tool on a US vendor's EU region. Match the granularity of what you collect to the questions you actually need answered.

## Common Mistakes

Do not send visitor data to a US vendor by default. Standard Google Analytics is the exact transfer European regulators have challenged; choose an EU-hosted or self-hosted tool, or document your safeguards.

Do not collect more than you use. Granular event capture and full IP logging create personal-data risk for insight you may never act on.

Do not assume cookieless equals consent-free. It often reduces the banner requirement, but confirm against your configuration and national guidance.

Do not ignore retention. Analytics data is personal data when it can identify behaviour; set a retention period and stick to it.

## Decision Checklist

Before choosing web analytics, answer:

- What visitor data will you collect, and is any of it personal data?
- Does the tool keep data in the EU or let you self-host first-party?
- Does your configuration avoid or minimise the cookie-consent requirement?
- What is the minimum you need to collect to answer your real questions?
- What retention period applies, and is it enforced?
- Could you locate and delete an individual's data on request?

If the team cannot answer these, start with a cookieless, self-hostable tool and collect the minimum before adding deeper product analytics.

## Related Guides

- [Software Sovereignty Checklist for European SMBs](/guides/software-sovereignty-checklist-smb/) — the diligence steps behind these picks.
- [Resilient Software Stack Checklist](/guides/resilient-software-stack-smb/) — export and retention planning for analytics data.
- [Digital Sovereignty Software Stack for European SMBs](/guides/digital-sovereignty-software-stack-smb/) — where analytics fits in the wider stack.
- See the [scoring methodology](/methodology/) behind these judgments.
