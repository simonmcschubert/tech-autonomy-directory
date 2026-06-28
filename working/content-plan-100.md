# Content Plan: Next 100 Pieces

## Purpose

This plan turns the directory strategy into a publishable editorial backlog. The next pieces should deepen the CRM cluster first, then expand into workflow automation, knowledge management, project/work management, AI productivity, support, workspace, HR, accounting, and stack-level operating guides.

**100 is a backlog ceiling, not a quota.** The strategy principle is "fewer pages with strong judgment over many thin pages." Treat every item below as a hypothesis that must earn publication by clearing the QA checklist and the cannibalization guardrail. A cluster that reaches its goal in 12 strong pages should not be padded to a fixed count.

**Keyword ownership lives in [docs/seo-keyword-map.md](../docs/seo-keyword-map.md).** That register is the source of truth for which query each page owns and which slug it gets. Every item in this plan must have a matching row there before it ships; the two files must never disagree on a keyword or slug.

## Reality Check: What Is Actually Live

Before counting any "seeded" page as done, confirm it is published, not just authored. Several existing CRM-cluster files carry `permalink: false` (for example `src/content/categories/crm.md` and `src/content/methodology/ai-readiness.md`), which means the data exists but the page is **not routed or indexable**. The published comparisons (e.g. `comparisons/zoho-crm-vs-hubspot-crm.md`) do have real permalinks.

Current authored CRM base:

- 8 tool profiles: attio, brevo-crm, capsule, folk, hubspot-crm, monday-crm, pipedrive, zoho-crm (+ matching vendor profiles)
- 1 category guide: crm (`permalink: false` — not live)
- 3 comparisons (live): hubspot-vs-pipedrive, pipedrive-vs-monday-crm, zoho-crm-vs-hubspot-crm
- 2 alternatives (live): hubspot-alternative, pipedrive-alternative
- 1 stack: service-business-crm-automation
- 9 methodology notes (several `permalink: false`)
- `agent-workflows/` route exists but has no published content

**Pre-sprint task (blocks item 1 onward):** audit `permalink` across the CRM base and publish what is meant to be live. Do not author new pages on top of an unpublished base.

## Editorial Rules For Every Piece

- Lead with the answer, not background.
- Fill the SEO/AEO frontmatter contract for real, not as decoration: `primary_query`, `secondary_queries`, `search_intent`, `target_question`, a 40–70 word `direct_answer`, `schema_type`, `reviewed_by`, `last_updated`, plus `aeo.answer_summary` and `aeo.follow_up_questions`. The visible page must mirror these fields, and schema must match visible content.
- Use the European SMB lens: GDPR, implementation effort, maintenance burden, cost path, lock-in, agent readiness, governance, actionability, and recovery.
- Publish only when the page has a real recommendation, avoid-if guidance, source links, and a review date.
- Treat tool data as the durable asset; use content pages to package that data for a search intent.
- Use "agent-ready" as an operability and governance lens, not as AI-feature hype.

## Priorities Are Hypotheses, Not Facts

The P0–P3 labels encode strategic sequencing, not validated demand. Before committing a P0/P1 page, sanity-check that the `primary_query` has real, winnable search volume (a quick keyword/SERP look is enough at this stage). Demote, merge, or drop items whose query turns out to be near-zero volume or dominated by entrenched incumbents where the EU-SMB angle adds nothing. Record any demotion inline so the backlog stays honest.

## Sequencing Logic

1. Finish the CRM topic cluster because it already has data and templates.
2. Add automation because it connects naturally to agent-assisted workflows.
3. Add knowledge management because agents need reliable context.
4. Add project/work management and support because these are where CRM handoffs become operational.
5. Add workspace, AI productivity, HR, and accounting only after the core operating-stack categories have enough depth.
6. Add German pages selectively after English winners have proven search or editorial value.

### Expansion Gate Between Clusters

Do not open a new category cluster on momentum alone. A cluster earns the next one when **at least one** of the strategy's success signals appears for its published pages:

- Search impressions are trending up for its category/alternative/comparison pages, **or**
- Readers are clicking from its editorial pages into tool profiles, **or**
- An editorial reason (a stack guide or agent workflow) genuinely needs the next cluster's data to be complete.

If none holds after a fair window, deepen the current cluster (more comparisons, better internal links, refreshed reviews) instead of starting a new one. This keeps the maintenance burden — a named strategic risk — proportional to proven value.

## Topical Authority: Hub And Spoke

Each category cluster is a hub-and-spoke, not a flat list of pages:

- **Hub:** the category guide (the pillar). It links down to every tool profile, comparison, alternative, and stack in the cluster.
- **Spokes:** tool profiles, comparisons, alternatives, agent workflows, stacks. Each spoke links **up** to the hub and **sideways** to its most relevant siblings (e.g. a tool profile links to its own alternatives page and its top two comparisons).
- **Cross-cluster bridges:** stack guides and agent workflows are the connective tissue between clusters (CRM → automation → project management). Use them deliberately to pass authority between hubs.

Every new page must declare its hub and at least two sibling links before it ships. This is what turns 100 pages into a ranking system rather than 100 orphans.

## Backlog

Notes on specific rows follow the table. The "New data?" column flags whether a piece can reuse current data (ship now) or needs a fresh data cluster first (gated by "Data Needed Before Expansion").

| # | Priority | New data? | Page Type | Working Title | Primary Intent | Why It Exists |
|---:|---|---|---|---|---|---|
| 1 | P0 | No | Category guide | Best CRM Software For Small European Teams | best CRM software for small business | **Upgrade the existing `categories/crm.md` in place** to be the answer-first pillar — do not create a second competing URL (see note A). |
| 2 | P0 | No | Compliance guide | GDPR-Compliant CRM For European SMBs | GDPR compliant CRM | Captures high-intent compliance demand without pretending to give legal certification. |
| 3 | — | — | Routing task | HubSpot vs Zoho CRM (canonical order) | HubSpot vs Zoho CRM | **Not a new page.** Add an alias/301 from the query-order variant to the existing `zoho-crm-vs-hubspot-crm` page (see note B). |
| 4 | P0 | No | Comparison | Pipedrive vs Zoho CRM | Pipedrive vs Zoho CRM | Common small-team choice: focused sales discipline versus configurable value suite. |
| 5 | P0 | No | Comparison | Pipedrive vs Capsule | Pipedrive vs Capsule | Useful for teams choosing between lightweight sales CRM options. |
| 6 | P0 | No | Comparison | Attio vs folk | Attio vs folk | Modern relationship CRM comparison for founder-led and network-heavy teams. |
| 7 | P0 | No | Comparison | HubSpot vs monday CRM | HubSpot vs monday CRM | Suite-led commercial system versus flexible work-management CRM. |
| 8 | P0 | No | Comparison | Brevo CRM vs HubSpot CRM | Brevo CRM vs HubSpot | Communication-led European option versus broader commercial suite. |
| 9 | P0 | No | Alternative | Zoho CRM Alternatives | Zoho CRM alternative | Captures users frustrated by complexity, UX, or admin burden. |
| 10 | P0 | No | Alternative | monday CRM Alternatives | monday CRM alternative | Captures teams outgrowing board sprawl or seeking stricter CRM conventions. |
| 11 | P0 | No | Alternative | Attio Alternatives | Attio alternative | Helps teams that like modern CRM but need more sales convention or EU reassurance. |
| 12 | P0 | No | Alternative | Capsule Alternatives | Capsule CRM alternative | Helps users who need more automation, marketing, or workflow depth. |
| 13 | P0 | No | Alternative | Brevo CRM Alternatives | Brevo CRM alternative | Useful where teams need deeper sales ops than a communication-led CRM offers. |
| 14 | P0 | No | Alternative | folk Alternatives | folk CRM alternative | Captures relationship-work buyers who may need stronger pipeline, reporting, or governance. |
| 15 | P0 | No | Stack guide | CRM Stack For A 5-Person Agency | agency CRM stack | Converts the CRM cluster into a concrete buyer scenario. |
| 16 | P0 | No | Stack guide | CRM Stack For A Small Consulting Firm | consulting firm CRM stack | Similar buyer, different operating rhythm and relationship model. |
| 17 | P0 | No | Stack guide | CRM Stack For A B2B SaaS Startup In Europe | B2B SaaS startup CRM stack | High-value scenario with HubSpot, Pipedrive, Attio, and automation trade-offs. |
| 18 | P0 | No | Agent workflow | Agent-Assisted Lead Triage In A CRM | CRM lead triage automation | Natural first workflow from existing CRM lead-enrichment data. |
| 19 | P0 | No | Agent workflow | Agent-Assisted CRM Data Cleanup | CRM data cleanup agent | Agent-readiness page with clear approval and rollback boundaries. |
| 20 | P0 | No | Agent workflow | Agent-Assisted Sales Follow-Up Drafting | AI sales follow-up CRM | Useful workflow where agents draft but humans approve. |
| 21 | P1 | No | Buying guide | How To Choose A CRM Without Overbuilding It | choose CRM small business | Opinionated evergreen guide that can link to all CRM profiles. |
| 22 | P1 | No | Buying guide | CRM Migration Checklist For Small European Teams | CRM migration checklist | Practical middle-funnel content with governance, export, and cleanup notes. |
| 23 | P1 | No | Buying guide | CRM Fields A Small Team Should Define Before Importing Contacts | CRM fields small business | Data hygiene piece that supports agent-readiness claims. |
| 24 | P1 | No | Buying guide | CRM Pipeline Stages For Service Businesses | CRM pipeline stages service business | Captures operational search demand and supports service stack page. |
| 25 | P1 | No | Buying guide | CRM Approval Points For Agent-Assisted Sales Workflows | CRM automation approval workflow | Differentiating content around human approval and recovery. |
| 26 | P1 | No | Methodology explainer | How We Score Agent Readiness In CRM Tools | agent ready CRM | Public, linkable explainer that **extends, not duplicates,** `methodology/ai-readiness.md` (see note C). |
| 27 | P1 | No | Methodology explainer | What "Recovery" Means In Agent-Operated Software | AI agent recovery software | Defines a unique scoring dimension for answer engines and readers. |
| 28 | P1 | No | Methodology explainer | Why Native AI Features Are Not The Same As Agent Readiness | AI features vs agent readiness | Core positioning piece against AI tool list noise. |
| 29 | P1 | No | Data guide | CRM Source Review Checklist | CRM software review checklist | Internal quality standard that can also earn trust publicly. |
| 30 | P1 | No | Report | CRM For European SMBs: 2026 Shortlist | CRM shortlist 2026 | Annualized summary of the CRM data once source reviews are current. |
| 31 | P1 | Yes | Category guide | Best Workflow Automation Tools For European SMBs | best automation tools for small business | Second category cluster and strongest bridge from CRM to agents. |
| 32 | P1 | Yes | Tool profile | Make | Make automation tool | Essential automation option for European SMB workflows. |
| 33 | P1 | Yes | Tool profile | n8n | n8n automation | Important EU-relevant and self-hostable automation option. |
| 34 | P1 | Yes | Tool profile | Zapier | Zapier automation | Mainstream benchmark for automation comparisons. |
| 35 | P1 | Yes | Tool profile | Power Automate | Microsoft Power Automate | Important for Microsoft-heavy SMBs. |
| 36 | P1 | Yes | Tool profile | Relay.app | Relay.app automation | Useful agent/workflow automation entrant to evaluate. |
| 37 | P1 | Yes | Tool profile | Activepieces | Activepieces automation | Open-source/self-hostable angle for EU-conscious teams. |
| 38 | P1 | Yes | Comparison | n8n vs Make | n8n vs Make | Priority keyword from strategy. |
| 39 | P1 | Yes | Comparison | Zapier vs Make | Zapier vs Make | Common buyer comparison for SMB automation. |
| 40 | P1 | Yes | Comparison | n8n vs Zapier | n8n vs Zapier | Self-hostable/control versus mainstream ease. |
| 41 | P1 | Yes | Comparison | Power Automate vs Zapier | Power Automate vs Zapier | Microsoft ecosystem versus neutral automation layer. |
| 42 | P1 | Yes | Alternative | Zapier Alternatives | Zapier alternative | Priority keyword from strategy. |
| 43 | P1 | Yes | Alternative | Make Alternatives | Make alternative | Useful for teams hitting complexity, cost, or governance limits. |
| 44 | P1 | Yes | Alternative | n8n Alternatives | n8n alternative | Useful for teams that like control but need less admin burden. |
| 45 | P1 | Yes | Stack guide | CRM And Automation Stack For A Small Service Business | CRM automation stack | Expands existing service stack with real automation category data. |
| 46 | P1 | Yes | Agent workflow | Agent-Assisted Lead Enrichment With Human Approval | lead enrichment automation CRM | Concrete workflow that ties CRM and automation together. |
| 47 | P1 | Yes | Agent workflow | Agent-Assisted Form-To-CRM Routing | form to CRM automation | High-value small-team workflow with clear failure modes. |
| 48 | P1 | Yes | Agent workflow | Agent-Assisted Deal Handoff To Delivery | sales to delivery handoff automation | Connects CRM to project/work-management categories. |
| 49 | P1 | No | Buying guide | When A Small Team Should Not Automate Yet | small business automation mistakes | Opinionated anti-hype piece that builds trust. |
| 50 | P1 | No | Buying guide | Automation Governance Checklist For European SMBs | automation governance checklist | Makes approval, logs, and recovery practical. |
| 51 | P2 | Yes | Category guide | Best Knowledge Base Software For European SMBs | best knowledge base software | Third cluster; agent context depends on good knowledge systems. |
| 52 | P2 | Yes | Tool profile | Notion | Notion knowledge base | Mainstream benchmark with workspace lock-in considerations. |
| 53 | P2 | Yes | Tool profile | Confluence | Confluence knowledge base | Important for established teams and Atlassian stacks. |
| 54 | P2 | Yes | Tool profile | Slite | Slite knowledge base | European-friendly collaborative knowledge option. |
| 55 | P2 | Yes | Tool profile | Nuclino | Nuclino knowledge base | Lightweight European knowledge base angle. |
| 56 | P2 | Yes | Tool profile | Guru | Guru knowledge management | Useful for verification and support/sales enablement workflows. |
| 57 | P2 | Yes | Tool profile | Document360 | Document360 knowledge base | External/internal knowledge base option for SMBs. |
| 58 | P2 | Yes | Comparison | Notion vs Confluence | Notion vs Confluence | Large existing demand with clear SMB trade-off. |
| 59 | P2 | Yes | Comparison | Notion vs Slite | Notion vs Slite | Workspace breadth versus focused team knowledge. |
| 60 | P2 | Yes | Comparison | Slite vs Nuclino | Slite vs Nuclino | Lightweight knowledge comparison with European relevance. |
| 61 | P2 | Yes | Alternative | Notion Alternatives | Notion alternative | Priority keyword from strategy. |
| 62 | P2 | Yes | Alternative | Confluence Alternatives | Confluence alternative | Captures teams seeking less admin or Atlassian lock-in. |
| 63 | P2 | Yes | Stack guide | Knowledge Base Stack For A Small Remote Team | remote team knowledge base stack | Scenario-led guide with agent retrieval implications. |
| 64 | P2 | Yes | Agent workflow | Agent-Assisted Knowledge Base Cleanup | knowledge base AI cleanup | Workflow around stale docs, source review, and approval. |
| 65 | P2 | Yes | Agent workflow | Agent Answers From Internal Knowledge With Citations | internal knowledge AI assistant | Differentiating agent-readiness use case. |
| 66 | P2 | Yes | Buying guide | Knowledge Base Structure For Agent-Readable Company Context | agent readable knowledge base | Strategic bridge between knowledge management and agent readiness. |
| 67 | P2 | Yes | Category guide | Best Project Management Tools For European SMBs | best project management tools small business | Operational handoff category that complements CRM. |
| 68 | P2 | Yes | Tool profile | Asana | Asana project management | Mainstream benchmark. |
| 69 | P2 | Yes | Tool profile | Trello | Trello project management | Lightweight option for very small teams. |
| 70 | P2 | Yes | Tool profile | ClickUp | ClickUp project management | Broad-suite work management with complexity risk. |
| 71 | P2 | Yes | Tool profile | Basecamp | Basecamp project management | Low-noise operational alternative. |
| 72 | P2 | Yes | Tool profile | Linear | Linear project management | Useful for product/software teams. |
| 73 | P2 | Yes | Comparison | Asana vs monday.com | Asana vs monday | Popular work-management comparison. |
| 74 | P2 | Yes | Comparison | Trello vs Asana | Trello vs Asana | Simple boards versus structured project management. |
| 75 | P2 | Yes | Comparison | ClickUp vs Notion | ClickUp vs Notion | Work management versus workspace database ambiguity. |
| 76 | P2 | Yes | Alternative | ClickUp Alternatives | ClickUp alternative | Captures complexity and sprawl frustration. |
| 77 | P2 | Yes | Stack guide | Sales-To-Delivery Stack For A Small Agency | sales delivery stack agency | Connects CRM, automation, and project management. |
| 78 | P2 | Yes | Agent workflow | Agent-Assisted Project Handoff From Closed Deals | CRM project handoff agent | High-value CRM-to-operations workflow. |
| 79 | P2 | Yes | Buying guide | How To Keep Work-Management Boards From Becoming A Mess | work management governance | Strong opinionated support for monday/ClickUp/Asana pages. |
| 80 | P2 | Yes | Buying guide | Project Management Permissions For Agent-Assisted Teams | project management permissions AI agents | Governance-focused differentiator. |
| 81 | P3 | Yes | Category guide | Best Customer Support Tools For European SMBs | best customer support software small business | Support is a natural next agent workflow surface. |
| 82 | P3 | Yes | Tool profile | Intercom | Intercom support | AI-heavy support benchmark with cost and lock-in questions. |
| 83 | P3 | Yes | Tool profile | Zendesk | Zendesk support | Established benchmark for support workflows. |
| 84 | P3 | Yes | Tool profile | Help Scout | Help Scout support | SMB-friendly support option. |
| 85 | P3 | Yes | Tool profile | Crisp | Crisp support | European vendor angle for chat/support. |
| 86 | P3 | Yes | Comparison | Intercom vs Zendesk | Intercom vs Zendesk | High-volume comparison with agent readiness angle. |
| 87 | P3 | Yes | Alternative | Intercom Alternatives | Intercom alternative | Captures cost, complexity, and AI support demand. |
| 88 | P3 | Yes | Agent workflow | Agent-Assisted Support Triage With Approval Rules | support triage AI agent | Strong agent workflow with clear guardrails. |
| 89 | P3 | Yes | Category guide | Best Workspace Suites For European SMBs | Google Workspace vs Microsoft 365 SMB | Foundation stack category for email, docs, identity, and data. |
| 90 | P3 | Yes | Comparison | Google Workspace vs Microsoft 365 For European SMBs | Google Workspace vs Microsoft 365 | Core stack decision with governance, data, and admin trade-offs. |
| 91 | P3 | Yes | Tool profile | Google Workspace | Google Workspace SMB | Workspace benchmark. |
| 92 | P3 | Yes | Tool profile | Microsoft 365 | Microsoft 365 SMB | Workspace benchmark. |
| 93 | P3 | Yes | Category guide | Best AI Productivity Tools For European SMBs | best AI productivity tools business | Broad demand filtered through governance and data handling. |
| 94 | P3 | Yes | Comparison | ChatGPT Team vs Microsoft Copilot | ChatGPT Team vs Microsoft Copilot | High-intent AI productivity decision. |
| 95 | P3 | No | Buying guide | AI Tool Approval Policy For A Small European Company | AI tool policy small business | Practical governance content that supports all agent/AI pages. |
| 96 | P3 | Yes | Category guide | Best HR Software For Small European Teams | best HR software small business Europe | Later category, useful for sensitive-data governance. |
| 97 | P3 | Yes | Category guide | Best Accounting Software For European SMBs | best accounting software small business Europe | Later category, high trust and source-review burden. |
| 98 | P3 | No | German guide | Beste CRM-Systeme Fuer Kleine Unternehmen | beste CRM Systeme kleine Unternehmen | First selective German page; gated by note D. |
| 99 | P3 | No | German guide | DSGVO CRM Fuer Kleine Unternehmen | DSGVO CRM | German compliance demand with careful legal-disclaimer framing; gated by note D. |
| 100 | P3 | No | German alternative | HubSpot Alternative Fuer Europaeische SMBs | HubSpot Alternative | German second-wave demand that can reuse English comparison data; gated by note D. |

### Backlog Notes

- **Note A (item 1 — avoid cannibalization):** the existing `categories/crm.md` already owns the CRM category intent. Do **not** publish a second URL targeting "best CRM software for small business." Upgrade `categories/crm.md` in place to be the answer-first pillar (it currently has `permalink: false`, so publishing it is itself part of the work) and make it the cluster hub. Two pages on one query split signals and trigger keyword cannibalization.
- **Note B (item 3 — not a content piece):** `comparisons/zoho-crm-vs-hubspot-crm` already exists and is live. "HubSpot vs Zoho CRM" is the same comparison in reversed query order. Solve it with a canonical/alias or 301 to the existing page, not a duplicate. It is listed without a priority because it consumes a routing task, not an editorial slot — so the editorial backlog is effectively 99 pages.
- **Note C (items 26–28 — extend, don't duplicate):** `methodology/ai-readiness.md` already defines agent readiness. Items 26–28 should be public-facing explainers that link to and expand the methodology note, not parallel definitions. Reconcile terminology so scores, the methodology note, and these explainers use one vocabulary.
- **Note D (items 98–100 — German gate):** only create these once the matching English page meets a product.md trigger — meaningful German/DACH search impressions, clear keyword demand, a DACH-specific intent (DSGVO), or a genuinely different search intent. A pure translation does not qualify. Place under `/de/` with `hreflang`/`x-default` back to the English root.

## First 20-Piece Production Sprint

Run the pre-sprint `permalink` audit first (see Reality Check). Then publish items 1–20 only after checking that supporting tool data, scorecards, sources, reviews, and disclosures exist. The safest order is:

1. Publish/upgrade the CRM pillar (item 1) and the comparison and alternative pages that reuse current CRM data.
2. Publish the GDPR CRM guide and CRM buying guides once legal/source fields are reviewed.
3. Publish CRM stack and workflow pages after delegation boundaries, approval points, and recovery notes are explicit.
4. Only then begin automation tool profiles, because automation comparisons need a fresh data cluster.

Each sprint page must declare its hub and at least two sibling internal links before it ships (see Topical Authority).

## Data Needed Before Expansion

Items marked "New data? = Yes" are blocked until their data cluster exists. Add structured data (tool, vendor, scorecard, sources, disclosures) before authoring:

- Before items 31–50: Make, n8n, Zapier, Power Automate, Relay.app, Activepieces.
- Before items 51–66: Notion, Confluence, Slite, Nuclino, Guru, Document360.
- Before items 67–80: Asana, Trello, ClickUp, Basecamp, Linear, and monday.com work management if it is distinct from monday CRM.
- Before items 81–88: Intercom, Zendesk, Help Scout, Crisp.
- Before items 89–95: Google Workspace, Microsoft 365, ChatGPT Team, Microsoft Copilot.

## Maintenance Cadence

A 100-page surface is a maintenance liability, not just an asset — "maintenance burden" is a named strategic risk. Adopt a standing rule before the backlog grows:

- Re-review the highest-traffic and highest-risk pages (GDPR, compliance, pricing-sensitive comparisons) on a fixed cadence; surface stale `last_updated` dates.
- When source data changes, the dependent content pages — not just the tool profile — must be flagged for review.
- Each new cluster added increases the review queue; factor that into the Expansion Gate decision.

## Content QA Checklist

- The page answers the primary query in the first screen.
- The SEO/AEO frontmatter is complete and the visible page mirrors it (40–70 word `direct_answer`, follow-up questions, schema that matches visible content).
- The recommendation is clear enough to quote.
- The page says who should avoid the recommendation.
- The page includes a comparison table where useful.
- **No cannibalization:** no other page targets the same `primary_query`; reversed-order or near-duplicate intents are canonicalized, not re-authored.
- **Topical authority:** the page links up to its hub and sideways to at least two relevant siblings.
- Agent delegation boundaries are concrete, not aspirational.
- Approval points and recovery paths are named for agent-assisted workflows.
- Every changeable factual claim is backed by a source record.
- Review date and review status are visible.
- The page is actually routable (`permalink` set) and included in the sitemap.
