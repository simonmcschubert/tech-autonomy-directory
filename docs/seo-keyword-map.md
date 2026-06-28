# SEO Keyword Map (Cannibalization Register)

## What This File Is

The single source of truth that maps **every content piece to exactly one primary keyword — or to `none`**. Its job is to prevent keyword cannibalization: two URLs competing for the same query, splitting click-through and ranking signals.

This register is durable documentation. It pairs with the evergreen editorial backlog in [../working/content-plan.md](../working/content-plan.md): the plan decides *what to publish and when*; this file decides *what query each page is allowed to own*.

## The Rules

1. **One primary keyword per live URL.** No two `LIVE` (or planned-to-be-live) pages may share a `Primary keyword`. This is the cannibalization rule.
2. **`primary_query` in a page's frontmatter must match its `Primary keyword` here, exactly.** The register is authoritative; the frontmatter follows it.
3. **The slug must contain the primary keyword.** Comparison, alternative, guide, stack, agent-workflow, and report slugs are derived from the keyword (e.g. `n8n vs Make` → `/comparisons/n8n-vs-make/`). **Exception:** entity pages — tools, vendors, categories — are keyed by their entity slug per the route model in `docs/content-model.md` (`/tools/{tool}/`, `/categories/{category}/`), so their slug contains the brand/category noun but not search modifiers like "review" or "best".
4. **`none` is a valid, deliberate value.** Vendor profiles, internal methodology notes, and navigational pages intentionally do **not** target a search query. Marking them `none` keeps them from competing with the page that *does* own the intent.
5. **Secondary keywords may repeat across pages, but a secondary keyword may never be another page's primary.** If a secondary term is strong enough to deserve its own page, promote it to a primary here first and resolve the conflict.
6. **Reversed-order / near-duplicate queries are aliases, not pages.** Canonicalize them to the owning URL (301 or `rel=canonical`); never author a second page.
7. **Add the row before you publish.** A page that is not in this register is not cleared to ship. A row whose conflict is unresolved blocks the lower-priority page.

### Status values

| Status | Meaning |
|---|---|
| `LIVE` | Routed (`permalink` set) and indexable now. |
| `AUTHORED` | File exists but `permalink: false` — not routed yet. |
| `DATA` | Category data YAML seeded (`published: false`) but no editorial content page yet; category route not rendering. |
| `PLANNED` | In the backlog, not authored. |
| `ALIAS` | Not its own page; canonical/301 to the owning URL. |
| `NONE` | Intentionally targets no search query. |

> **Routing reality (corrected 2026-06-27):** `permalink: false` does **not** mean a page is unpublished. Tool, vendor, and category pages are rendered by pagination templates (`src/tools/tool.njk`, `src/categories/category.njk`) that pull each page's editorial fragment in by id, so they are **LIVE** despite `permalink: false`. Only self-permalinked editorial pages (comparisons, alternatives, stacks, and guides under `/guides/`) publish from their own file. `/guides/` has no index-listing template yet — guide pages are reachable by URL but not yet linked from a hub page. **Agent-workflow pages** are different again: they render from YAML data records in `src/_data/agent-workflows/` via `workflow.njk`, not from markdown. They honour an optional `status: draft` (filtered out in `directory.js`); records with no status are LIVE. Caveat: there is no `src/vendors/` route template, so vendor fragments are authored but not yet routed.
>
> **SEO frontmatter note:** earlier CRM pages predate the SEO/AEO frontmatter contract in `docs/content-model.md`. Backfill `seo.primary_query` from this register as each page is next edited; new pages must include it from the start.

## Active Cannibalization Conflicts To Resolve

These are the live or imminent collisions. Resolve each before publishing the second page.

| Keyword | Pages competing | Resolution |
|---|---|---|
| HubSpot vs Zoho CRM | `comparisons/zoho-crm-vs-hubspot-crm` (LIVE) **and** plan item 3 | **Alias.** 301 the reversed order to the live page; item 3 is not a new URL. |

Resolved:

- ~~best CRM software for small business — `categories/crm` and plan item 1~~ → **Resolved (2026-06-27):** item 1 was delivered by enriching `categories/crm` in place (answer-first hub + SEO/AEO frontmatter + spoke links). No second URL was created.

No other conflicts are currently active. The tables below are structured to keep it that way.

---

## First Sovereignty Sprint Ownership Check

Confirmed on 2026-06-28: each active sprint page in `working/content-plan.md` has exactly one primary-keyword owner in this register.

| Primary keyword | Route | Status |
|---|---|---|
| software sovereignty score | `/guides/software-sovereignty-score/` | PLANNED |
| data residency vs jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | PLANNED |
| software vendor diligence checklist Europe | `/guides/vendor-diligence-checklist-european-smb/` | PLANNED |
| CRM data export checklist | `/guides/crm-data-export-migration-checklist/` | PLANNED |
| best automation tools for small business | `/categories/automation/` | DATA |
| n8n vs Make | `/comparisons/n8n-vs-make/` | PLANNED |

No keyword conflict blocks the first content sprint. The automation hub can publish as a focused four-tool shortlist if the page clearly states that Microsoft-heavy and AI-native workflow options will be reviewed next.

---

## CRM Cluster

### Existing pages (authored or live)

| Primary keyword | Page | Status | Notes |
|---|---|---|---|
| best CRM software for small business | `/categories/crm/` | LIVE | Cluster **hub** (entity route). Enriched into an answer-first guide with SEO/AEO frontmatter and spoke links (item 1, 2026-06-27). Owns the category head term. |
| HubSpot CRM review | `/tools/hubspot-crm/` | LIVE | Tool profile (entity route). Secondary: "is HubSpot good for small business". |
| Pipedrive review | `/tools/pipedrive/` | LIVE | |
| Zoho CRM review | `/tools/zoho-crm/` | LIVE | |
| monday CRM review | `/tools/monday-crm/` | LIVE | |
| Capsule CRM review | `/tools/capsule/` | LIVE | |
| Attio review | `/tools/attio/` | LIVE | |
| folk CRM review | `/tools/folk/` | LIVE | |
| Brevo CRM review | `/tools/brevo-crm/` | LIVE | |
| HubSpot alternative | `/alternatives/hubspot-alternative/` | LIVE | |
| Pipedrive alternative | `/alternatives/pipedrive-alternative/` | LIVE | |
| HubSpot vs Pipedrive | `/comparisons/hubspot-vs-pipedrive/` | LIVE | |
| Pipedrive vs monday CRM | `/comparisons/pipedrive-vs-monday-crm/` | LIVE | |
| Brevo CRM vs HubSpot | `/comparisons/brevo-crm-vs-hubspot-crm/` | LIVE | Published with sovereignty/privacy trade-off angle, 2026-06-28. |
| Pipedrive vs Zoho CRM | `/comparisons/pipedrive-vs-zoho-crm/` | LIVE | Published with governance/recovery angle, 2026-06-28. |
| Zoho CRM vs HubSpot | `/comparisons/zoho-crm-vs-hubspot-crm/` | LIVE | Owns the "HubSpot vs Zoho CRM" alias too. |
| GDPR compliant CRM | `/guides/gdpr-compliant-crm/` | LIVE | Practical privacy diligence guide; not legal advice or certification. |
| digital sovereignty software stack SMB | `/guides/digital-sovereignty-software-stack-smb/` | LIVE | New sovereignty pillar. |
| software sovereignty checklist SMB | `/guides/software-sovereignty-checklist-smb/` | LIVE | Reusable vendor/control diligence checklist. |
| resilient software stack SMB | `/guides/resilient-software-stack-smb/` | LIVE | Resilience and recovery checklist. |
| software sovereignty score | `/guides/software-sovereignty-score/` | PLANNED | Next sprint methodology page. |
| data residency vs jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | PLANNED | Next sprint definition page. |
| software vendor diligence checklist Europe | `/guides/vendor-diligence-checklist-european-smb/` | PLANNED | Next sprint diligence checklist. |
| CRM data export checklist | `/guides/crm-data-export-migration-checklist/` | PLANNED | Next sprint CRM resilience page. |
| service business CRM stack | `/stacks/service-business-crm-automation/` | LIVE | |
| _none_ | `/vendors/{hubspot,pipedrive,zoho,monday,capsule,attio,folk,brevo}/` | NONE | Company profiles. No search target — must not compete with tool profiles. |
| _none_ | `/methodology/{ai-readiness,complexity,costs,ease-of-use,european-context,gdpr-conformity,lock-in-risk,modern-ui,source-review}/` | NONE | Internal scoring notes. Public-facing keyword versions live as items 26–29. |

### Planned (from the backlog)

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 1 | best CRM software for small business | `/categories/crm/` (enriched in place) | DONE (live hub) |
| 2 | GDPR compliant CRM | `/guides/gdpr-compliant-crm/` | DONE (live guide) |
| 3 | HubSpot vs Zoho CRM | → `/comparisons/zoho-crm-vs-hubspot-crm/` | ALIAS |
| 4 | Pipedrive vs Zoho CRM | `/comparisons/pipedrive-vs-zoho-crm/` | DONE (live comparison) |
| 5 | Pipedrive vs Capsule | `/comparisons/pipedrive-vs-capsule/` | AUTHORED (draft) |
| 6 | Attio vs folk | `/comparisons/attio-vs-folk/` | AUTHORED (draft) |
| 7 | HubSpot vs monday CRM | `/comparisons/hubspot-vs-monday-crm/` | AUTHORED (draft) |
| 8 | Brevo CRM vs HubSpot | `/comparisons/brevo-crm-vs-hubspot-crm/` | DONE (live comparison) |
| 9 | Zoho CRM alternative | `/alternatives/zoho-crm-alternative/` | AUTHORED (draft) |
| 10 | monday CRM alternative | `/alternatives/monday-crm-alternative/` | AUTHORED (draft) |
| 11 | Attio alternative | `/alternatives/attio-alternative/` | AUTHORED (draft) |
| 12 | Capsule CRM alternative | `/alternatives/capsule-crm-alternative/` | AUTHORED (draft) |
| 13 | Brevo CRM alternative | `/alternatives/brevo-crm-alternative/` | AUTHORED (draft) |
| 14 | folk CRM alternative | `/alternatives/folk-crm-alternative/` | AUTHORED (draft) |
| 15 | agency CRM stack | `/stacks/agency-crm-stack/` | AUTHORED (draft) |
| 16 | consulting firm CRM stack | `/stacks/consulting-firm-crm-stack/` | AUTHORED (draft) |
| 17 | B2B SaaS startup CRM stack | `/stacks/b2b-saas-startup-crm-stack/` | AUTHORED (draft) |
| 18 | CRM lead triage automation | `/agent-workflows/crm-lead-triage-automation/` | AUTHORED (draft) |
| 19 | CRM data cleanup agent | `/agent-workflows/crm-data-cleanup-agent/` | AUTHORED (draft) |
| 20 | AI sales follow-up CRM | `/agent-workflows/ai-sales-follow-up-crm/` | AUTHORED (draft) |
| 21 | choose CRM small business | `/guides/choose-crm-small-business/` | PLANNED |
| 22 | CRM migration checklist | `/guides/crm-migration-checklist/` | PLANNED |
| 23 | CRM fields small business | `/guides/crm-fields-small-business/` | PLANNED |
| 24 | CRM pipeline stages service business | `/guides/crm-pipeline-stages-service-business/` | PLANNED |
| 25 | CRM automation approval workflow | `/guides/crm-automation-approval-workflow/` | PLANNED |
| 26 | agent ready CRM | `/guides/agent-ready-crm/` | PLANNED — extends methodology/ai-readiness |
| 27 | AI agent recovery software | `/guides/ai-agent-recovery-software/` | PLANNED |
| 28 | AI features vs agent readiness | `/guides/ai-features-vs-agent-readiness/` | PLANNED |
| 29 | CRM software review checklist | `/guides/crm-software-review-checklist/` | PLANNED |
| 30 | CRM shortlist 2026 | `/reports/crm-shortlist-2026/` | PLANNED |

---

## Automation Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 31 | best automation tools for small business | `/categories/automation/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 32 | Make review | `/tools/make/` | AUTHORED (draft) |
| 33 | n8n review | `/tools/n8n/` | AUTHORED (draft) |
| 34 | Zapier review | `/tools/zapier/` | AUTHORED (draft) |
| 35 | Power Automate review | `/tools/power-automate/` | AUTHORED (draft) |
| 36 | Relay.app review | `/tools/relay-app/` | AUTHORED (draft) |
| 37 | Activepieces review | `/tools/activepieces/` | AUTHORED (draft) |
| 38 | n8n vs Make | `/comparisons/n8n-vs-make/` | PLANNED |
| 39 | Zapier vs Make | `/comparisons/zapier-vs-make/` | PLANNED |
| 40 | n8n vs Zapier | `/comparisons/n8n-vs-zapier/` | PLANNED |
| 41 | Power Automate vs Zapier | `/comparisons/power-automate-vs-zapier/` | PLANNED |
| 42 | Zapier alternative | `/alternatives/zapier-alternative/` | PLANNED |
| 43 | Make alternative | `/alternatives/make-alternative/` | PLANNED |
| 44 | n8n alternative | `/alternatives/n8n-alternative/` | PLANNED |
| 45 | CRM automation stack | `/stacks/crm-automation-stack/` | PLANNED — distinct from #15 / service stack |
| 46 | lead enrichment automation CRM | `/agent-workflows/lead-enrichment-automation-crm/` | PLANNED |
| 47 | form to CRM automation | `/agent-workflows/form-to-crm-automation/` | PLANNED |
| 48 | sales to delivery handoff automation | `/agent-workflows/sales-to-delivery-handoff-automation/` | PLANNED |
| 49 | small business automation mistakes | `/guides/small-business-automation-mistakes/` | PLANNED |
| 50 | automation governance checklist | `/guides/automation-governance-checklist/` | PLANNED |

---

## Knowledge Management Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 51 | best knowledge base software | `/categories/knowledge-base/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 52 | Notion review | `/tools/notion/` | AUTHORED (draft) |
| 53 | Confluence review | `/tools/confluence/` | AUTHORED (draft) |
| 54 | Slite review | `/tools/slite/` | AUTHORED (draft) |
| 55 | Nuclino review | `/tools/nuclino/` | AUTHORED (draft) |
| 56 | Guru review | `/tools/guru/` | AUTHORED (draft) |
| 57 | Document360 review | `/tools/document360/` | AUTHORED (draft) |
| 58 | Notion vs Confluence | `/comparisons/notion-vs-confluence/` | PLANNED |
| 59 | Notion vs Slite | `/comparisons/notion-vs-slite/` | PLANNED |
| 60 | Slite vs Nuclino | `/comparisons/slite-vs-nuclino/` | PLANNED |
| 61 | Notion alternative | `/alternatives/notion-alternative/` | PLANNED |
| 62 | Confluence alternative | `/alternatives/confluence-alternative/` | PLANNED |
| 63 | remote team knowledge base stack | `/stacks/remote-team-knowledge-base-stack/` | PLANNED |
| 64 | knowledge base AI cleanup | `/agent-workflows/knowledge-base-ai-cleanup/` | PLANNED |
| 65 | internal knowledge AI assistant | `/agent-workflows/internal-knowledge-ai-assistant/` | PLANNED |
| 66 | agent readable knowledge base | `/guides/agent-readable-knowledge-base/` | PLANNED |

---

## Project / Work Management Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 67 | best project management tools small business | `/categories/project-management/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 68 | Asana review | `/tools/asana/` | AUTHORED (draft) |
| 69 | Trello review | `/tools/trello/` | AUTHORED (draft) |
| 70 | ClickUp review | `/tools/clickup/` | AUTHORED (draft) |
| 71 | Basecamp review | `/tools/basecamp/` | AUTHORED (draft) |
| 72 | Linear review | `/tools/linear/` | AUTHORED (draft) |
| 73 | Asana vs monday | `/comparisons/asana-vs-monday/` | PLANNED |
| 74 | Trello vs Asana | `/comparisons/trello-vs-asana/` | PLANNED |
| 75 | ClickUp vs Notion | `/comparisons/clickup-vs-notion/` | PLANNED — cross-cluster (Notion is #52) |
| 76 | ClickUp alternative | `/alternatives/clickup-alternative/` | PLANNED |
| 77 | sales delivery stack agency | `/stacks/sales-delivery-stack-agency/` | PLANNED |
| 78 | CRM project handoff agent | `/agent-workflows/crm-project-handoff-agent/` | PLANNED |
| 79 | work management governance | `/guides/work-management-governance/` | PLANNED |
| 80 | project management permissions AI agents | `/guides/project-management-permissions-ai-agents/` | PLANNED |

---

## Support Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 81 | best customer support software small business | `/categories/customer-support/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 82 | Intercom review | `/tools/intercom/` | AUTHORED (draft) |
| 83 | Zendesk review | `/tools/zendesk/` | AUTHORED (draft) |
| 84 | Help Scout review | `/tools/help-scout/` | AUTHORED (draft) |
| 85 | Crisp review | `/tools/crisp/` | AUTHORED (draft) |
| 86 | Intercom vs Zendesk | `/comparisons/intercom-vs-zendesk/` | PLANNED |
| 87 | Intercom alternative | `/alternatives/intercom-alternative/` | PLANNED |
| 88 | support triage AI agent | `/agent-workflows/support-triage-ai-agent/` | PLANNED |

---

## Workspace + AI Productivity + Later Clusters

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 89 | best workspace suite for small business | `/categories/workspace-suites/` | DATA — category YAML seeded (`published: false`); editorial content page still needed. Distinct from #90. |
| 90 | Google Workspace vs Microsoft 365 | `/comparisons/google-workspace-vs-microsoft-365/` | PLANNED |
| 91 | Google Workspace review | `/tools/google-workspace/` | AUTHORED (draft) |
| 92 | Microsoft 365 review | `/tools/microsoft-365/` | AUTHORED (draft) |
| 93 | best AI productivity tools business | `/categories/ai-productivity/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 94 | ChatGPT Team vs Microsoft Copilot | `/comparisons/chatgpt-team-vs-microsoft-copilot/` | PLANNED |
| — | ChatGPT Team review | `/tools/chatgpt-team/` | AUTHORED (draft) — tool profile to support item 94 |
| — | Microsoft Copilot review | `/tools/microsoft-copilot/` | AUTHORED (draft) — tool profile to support item 94 |
| 95 | AI tool policy small business | `/guides/ai-tool-policy-small-business/` | PLANNED |
| 96 | best HR software small business Europe | `/categories/hr-software/` | PLANNED — cluster hub (entity route) |
| 97 | best accounting software small business Europe | `/categories/accounting-software/` | PLANNED — cluster hub (entity route) |

> **#89 vs #90 watch:** the backlog's stated intent for item 89 was "Google Workspace vs Microsoft 365 SMB," which collides with item 90. Resolved here by giving the **category guide (89)** the head term "best workspace suite for small business" and the **comparison (90)** the head-to-head term. Keep them distinct or merge into one.

---

## German Cluster (/de/, gated)

German pages target German queries — they do **not** cannibalize their English counterparts because the query language differs. They are gated by the product.md trigger (see plan note D).

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 98 | beste CRM Systeme kleine Unternehmen | `/de/kategorien/crm/` | PLANNED — gated (entity route) |
| 99 | DSGVO CRM | `/de/ratgeber/dsgvo-crm/` | PLANNED — gated |
| 100 | HubSpot Alternative | `/de/alternativen/hubspot-alternative/` | PLANNED — gated |

---

## Reserved / Do-Not-Target Keywords

Keywords deliberately left **unassigned** so no page accidentally claims them without a decision:

| Keyword | Why reserved |
|---|---|
| best AI CRM | Against the strategy ("the first useful angle is not best AI CRM"). Do not create until justified. |
| HubSpot vs Salesforce | Salesforce is out of the SMB scope; only add if a profile exists to support it. |
| free CRM | High volume, low fit; revisit only with a deliberate freemium angle. |

## Maintenance Protocol

- **Before publishing any page:** confirm its `Primary keyword` is unique among `LIVE`/`PLANNED` rows here, derive the slug so it contains the keyword (entity routes excepted), then copy the keyword verbatim into the page's `seo.primary_query`.
- **When the backlog changes:** update this register in the same commit. The plan and the map must never disagree on a slug or keyword.
- **Quarterly:** review `LIVE` rows against Search Console — if two URLs both rank for one query, one is mis-mapped; demote or canonicalize the weaker.
- **Promotion rule:** a recurring secondary keyword that earns its own page must be added here as a new primary *before* the page is authored, with any conflict resolved first.
