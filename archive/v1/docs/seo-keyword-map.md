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

> **Routing reality (corrected 2026-06-27):** `permalink: false` does **not** mean a page is unpublished. Tool, vendor, and category pages are rendered by pagination templates (`src/tools/tool.njk`, `src/categories/category.njk`) that pull each page's editorial fragment in by id, so they are **LIVE** despite `permalink: false`. Only self-permalinked editorial pages (comparisons, alternatives, stacks, and guides under `/guides/`) publish from their own file. `/guides/` now has an index hub (`src/guides/index.njk`, added 2026-07-01) that lists every guide and is linked from the main nav. **Agent-workflow pages** are different again: they render from YAML data records in `src/_data/agent-workflows/` via `workflow.njk`, not from markdown. They honour an optional `status: draft` (filtered out in `directory.js`); records with no status are LIVE. Caveat: there is no `src/vendors/` route template, so vendor fragments are authored but not yet routed.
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
| software sovereignty score | `/guides/software-sovereignty-score/` | LIVE |
| data residency vs jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | LIVE — published 2026-06-30 |
| software vendor diligence checklist Europe | `/guides/vendor-diligence-checklist-european-smb/` | LIVE — published 2026-06-30 |
| CRM data export checklist | `/guides/crm-data-export-migration-checklist/` | LIVE — published 2026-06-30 |
| open source automation tools | `/guides/open-source-automation-tools-smb/` | LIVE — published 2026-06-30 |
| best automation tools for small business | `/categories/automation/` | DATA |
| n8n vs Activepieces | `/comparisons/n8n-vs-activepieces/` | LIVE — published 2026-06-30 |
| n8n vs Make | `/comparisons/n8n-vs-make/` | LIVE — published 2026-06-30 |

No keyword conflict blocks the first content sprint. Scope update: the automation hub should not publish as only n8n, Make, Zapier, and Activepieces. Reserve open-source automation intent first, then publish the broader automation hub with true FOSS/open-source options represented.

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
| software sovereignty score | `/guides/software-sovereignty-score/` | LIVE | Next sprint methodology page. |
| data residency vs jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | LIVE | Next sprint definition page. |
| software vendor diligence checklist Europe | `/guides/vendor-diligence-checklist-european-smb/` | LIVE | Next sprint diligence checklist. |
| CRM data export checklist | `/guides/crm-data-export-migration-checklist/` | LIVE | Next sprint CRM resilience page. |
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
| 21 | choose CRM small business | `/guides/choose-crm-small-business/` | LIVE — published 2026-06-30 |
| 22 | CRM migration checklist | `/guides/crm-migration-checklist/` | LIVE — published 2026-06-30 |
| 23 | CRM fields small business | `/guides/crm-fields-small-business/` | LIVE — published 2026-06-30 |
| 24 | CRM pipeline stages service business | `/guides/crm-pipeline-stages-service-business/` | LIVE — published 2026-06-30 |
| 25 | CRM automation approval workflow | `/guides/crm-automation-approval-workflow/` | LIVE — published 2026-06-30 |
| 26 | agent ready CRM | `/guides/agent-ready-crm/` | LIVE — published 2026-06-30 |
| 27 | AI agent recovery software | `/guides/ai-agent-recovery-software/` | LIVE — published 2026-06-30 |
| 28 | AI features vs agent readiness | `/guides/ai-features-vs-agent-readiness/` | LIVE — published 2026-06-30 |
| 29 | CRM software review checklist | `/guides/crm-software-review-checklist/` | LIVE — published 2026-06-30 |
| 30 | CRM shortlist 2026 | `/reports/crm-shortlist-2026/` | PLANNED |

---

## Automation Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 31 | best automation tools for small business | `/categories/automation/` | LIVE — answer-first sovereignty-lens hub published 2026-06-30; links 12 automation tools incl. full FOSS set; spoke comparisons to follow |
| 32 | Make review | `/tools/make/` | AUTHORED (draft) |
| 33 | n8n review | `/tools/n8n/` | AUTHORED (draft) |
| 34 | Zapier review | `/tools/zapier/` | AUTHORED (draft) |
| 35 | Power Automate review | `/tools/power-automate/` | AUTHORED (draft) |
| 36 | Relay.app review | `/tools/relay-app/` | AUTHORED (draft) |
| 37 | Activepieces review | `/tools/activepieces/` | AUTHORED (draft) |
| 38 | Node-RED review | `/tools/node-red/` | AUTHORED (draft) |
| 39 | Huginn review | `/tools/huginn/` | AUTHORED (draft) |
| 40 | Windmill review | `/tools/windmill/` | AUTHORED (draft) |
| 41 | Automatisch review | `/tools/automatisch/` | AUTHORED (draft) |
| 42 | Kestra review | `/tools/kestra/` | AUTHORED (draft) |
| 43 | open source automation tools | `/guides/open-source-automation-tools-smb/` | LIVE — published 2026-06-30 |
| 44 | n8n vs Activepieces | `/comparisons/n8n-vs-activepieces/` | LIVE — published 2026-06-30 |
| 45 | Activepieces vs Node-RED | `/comparisons/activepieces-vs-node-red/` | LIVE — published 2026-06-30 |
| 46 | n8n vs Make | `/comparisons/n8n-vs-make/` | LIVE — published 2026-06-30 |
| 47 | Zapier vs Make | `/comparisons/zapier-vs-make/` | LIVE — published 2026-06-30 |
| 48 | n8n vs Zapier | `/comparisons/n8n-vs-zapier/` | LIVE — published 2026-06-30 |
| 49 | Power Automate vs Zapier | `/comparisons/power-automate-vs-zapier/` | LIVE — published 2026-06-30 |
| 50 | Zapier alternative | `/alternatives/zapier-alternative/` | LIVE — published 2026-06-30 |
| 51 | Make alternative | `/alternatives/make-alternative/` | LIVE — published 2026-06-30 |
| 52 | n8n alternative | `/alternatives/n8n-alternative/` | LIVE — published 2026-06-30 |
| 53 | CRM automation stack | `/stacks/crm-automation-stack/` | LIVE — published 2026-06-30 |
| 54 | lead enrichment automation CRM | `/agent-workflows/lead-enrichment-automation-crm/` | PLANNED |
| 55 | form to CRM automation | `/agent-workflows/form-to-crm-automation/` | PLANNED |
| 56 | sales to delivery handoff automation | `/agent-workflows/sales-to-delivery-handoff-automation/` | PLANNED |
| 57 | small business automation mistakes | `/guides/small-business-automation-mistakes/` | LIVE — published 2026-06-30 |
| 58 | automation governance checklist | `/guides/automation-governance-checklist/` | LIVE — published 2026-06-30 |

---

## Knowledge Management Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 59 | best knowledge base software | `/categories/knowledge-base/` | LIVE — answer-first sovereignty-lens hub published 2026-06-30; links 15 knowledge-base tools; spoke comparisons/alternatives to follow |
| 60 | Notion review | `/tools/notion/` | AUTHORED (draft) |
| 61 | Confluence review | `/tools/confluence/` | AUTHORED (draft) |
| 62 | Slite review | `/tools/slite/` | AUTHORED (draft) |
| 63 | Nuclino review | `/tools/nuclino/` | AUTHORED (draft) |
| 64 | Guru review | `/tools/guru/` | AUTHORED (draft) |
| 65 | Document360 review | `/tools/document360/` | AUTHORED (draft) |
| — | AppFlowy review | `/tools/appflowy/` | AUTHORED (draft) |
| — | BookStack review | `/tools/bookstack/` | AUTHORED (draft) |
| — | Wiki.js review | `/tools/wiki-js/` | AUTHORED (draft) |
| 66 | Notion vs Confluence | `/comparisons/notion-vs-confluence/` | LIVE — published 2026-06-30 |
| 67 | Notion vs Slite | `/comparisons/notion-vs-slite/` | LIVE — published 2026-06-30 |
| 68 | Slite vs Nuclino | `/comparisons/slite-vs-nuclino/` | LIVE — published 2026-06-30 |
| 69 | Notion alternative | `/alternatives/notion-alternative/` | LIVE — published 2026-06-30 |
| 70 | Confluence alternative | `/alternatives/confluence-alternative/` | LIVE — published 2026-06-30 |
| 71 | remote team knowledge base stack | `/stacks/remote-team-knowledge-base-stack/` | LIVE — published 2026-06-30 |
| 72 | knowledge base AI cleanup | `/agent-workflows/knowledge-base-ai-cleanup/` | PLANNED |
| 73 | internal knowledge AI assistant | `/agent-workflows/internal-knowledge-ai-assistant/` | PLANNED |
| 74 | agent readable knowledge base | `/guides/agent-readable-knowledge-base/` | LIVE — published 2026-06-30 |
| 118 | knowledge base export checklist | `/guides/knowledge-base-export-backup-checklist/` | LIVE — published 2026-07-01 |

---

## Project / Work Management Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 75 | best project management tools small business | `/categories/project-management/` | LIVE — answer-first category hub published 2026-06-30; spoke comparisons/alternatives/stack to follow |
| 76 | Asana review | `/tools/asana/` | AUTHORED (draft) |
| 77 | Trello review | `/tools/trello/` | AUTHORED (draft) |
| 78 | ClickUp review | `/tools/clickup/` | AUTHORED (draft) |
| 79 | Basecamp review | `/tools/basecamp/` | AUTHORED (draft) |
| 80 | Linear review | `/tools/linear/` | AUTHORED (draft) |
| — | OpenProject review | `/tools/openproject/` | AUTHORED (draft) |
| — | Plane review | `/tools/plane/` | AUTHORED (draft) |
| — | Taiga review | `/tools/taiga/` | AUTHORED (draft) |
| — | Leantime review | `/tools/leantime/` | AUTHORED (draft) |
| 81 | Asana vs monday | `/comparisons/asana-vs-monday/` | BLOCKED — no `monday` work-management tool profile exists (only `monday-crm`); needs a profile before authoring |
| 82 | Trello vs Asana | `/comparisons/trello-vs-asana/` | LIVE — published 2026-06-30 |
| 83 | ClickUp vs Notion | `/comparisons/clickup-vs-notion/` | LIVE — published 2026-06-30; cross-cluster (Notion is #60) |
| 84 | ClickUp alternative | `/alternatives/clickup-alternative/` | LIVE — published 2026-06-30 |
| 85 | sales delivery stack agency | `/stacks/sales-delivery-stack-agency/` | LIVE — published 2026-06-30 |
| 86 | CRM project handoff agent | `/agent-workflows/crm-project-handoff-agent/` | PLANNED |
| 87 | work management governance | `/guides/work-management-governance/` | LIVE — published 2026-06-30 |
| 88 | project management permissions AI agents | `/guides/project-management-permissions-ai-agents/` | LIVE — published 2026-06-30 |

---

## Support Cluster

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 89 | best customer support software small business | `/categories/customer-support/` | LIVE — answer-first sovereignty-lens hub published 2026-06-30; links 12 support tool profiles; spoke comparisons/alternatives to follow |
| 90 | Intercom review | `/tools/intercom/` | AUTHORED (draft) |
| 91 | Zendesk review | `/tools/zendesk/` | AUTHORED (draft) |
| 92 | Help Scout review | `/tools/help-scout/` | AUTHORED (draft) |
| 93 | Crisp review | `/tools/crisp/` | AUTHORED (draft) |
| — | Zammad review | `/tools/zammad/` | AUTHORED (draft) |
| — | Chatwoot review | `/tools/chatwoot/` | AUTHORED (draft) |
| — | FreeScout review | `/tools/freescout/` | AUTHORED (draft) |
| 94 | Intercom vs Zendesk | `/comparisons/intercom-vs-zendesk/` | LIVE — published 2026-06-30 |
| 95 | Intercom alternative | `/alternatives/intercom-alternative/` | LIVE — published 2026-06-30 |
| 96 | support triage AI agent | `/agent-workflows/support-triage-ai-agent/` | PLANNED |

---

## Workspace + AI Productivity + Later Clusters

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 97 | best workspace suite for small business | `/categories/workspace-suites/` | LIVE — answer-first sovereignty-lens hub published 2026-06-30; links 7 workspace tools. Distinct from #98. |
| 98 | Google Workspace vs Microsoft 365 | `/comparisons/google-workspace-vs-microsoft-365/` | LIVE — published 2026-06-30 |
| 99 | Google Workspace review | `/tools/google-workspace/` | AUTHORED (draft) |
| 100 | Microsoft 365 review | `/tools/microsoft-365/` | AUTHORED (draft) |
| — | CryptPad review | `/tools/cryptpad/` | AUTHORED (draft) |
| — | Nextcloud review | `/tools/nextcloud/` | AUTHORED (draft) |
| 101 | best AI productivity tools business | `/categories/ai-productivity/` | DATA — category YAML seeded (`published: false`); editorial content page still needed |
| 102 | ChatGPT Team vs Microsoft Copilot | `/comparisons/chatgpt-team-vs-microsoft-copilot/` | LIVE — published 2026-06-30 |
| — | ChatGPT Team review | `/tools/chatgpt-team/` | AUTHORED (draft) — tool profile to support item 102 |
| — | Microsoft Copilot review | `/tools/microsoft-copilot/` | AUTHORED (draft) — tool profile to support item 102 |
| — | Twenty CRM review | `/tools/twenty/` | AUTHORED (draft) |
| — | EspoCRM review | `/tools/espocrm/` | AUTHORED (draft) |
| — | SuiteCRM review | `/tools/suitecrm/` | AUTHORED (draft) |
| 103 | AI tool policy small business | `/guides/ai-tool-policy-small-business/` | LIVE — published 2026-06-30 |
| 104 | best HR software small business Europe | `/categories/hr-software/` | PLANNED — cluster hub (entity route) |
| 105 | best accounting software small business Europe | `/categories/accounting-software/` | PLANNED — cluster hub (entity route) |
| 119 | workspace admin controls checklist | `/guides/workspace-admin-controls-checklist/` | LIVE — published 2026-07-01 |
| 120 | email and document export checklist | `/guides/email-document-export-checklist/` | LIVE — published 2026-07-01 |

> **#97 vs #98 watch:** the backlog's stated intent for item 97 was "Google Workspace vs Microsoft 365 SMB," which collides with item 98. Resolved here by giving the **category guide (97)** the head term "best workspace suite for small business" and the **comparison (98)** the head-to-head term. Keep them distinct or merge into one.

---

## FOSS Sovereignty Category Hubs

These category hubs were published 2026-06-30 to give the 82 newly-published FOSS/open-core tool profiles a crawlable, internally-linked home. Each owns a distinct category head term (no overlap with the CRM/automation/knowledge/support/workspace hubs above). Spoke comparisons and alternatives are follow-on work.

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 109 | best self-hosting platform for small business | `/categories/infrastructure-hosting/` | LIVE — links 8 infrastructure tools (Docker, Kubernetes, k3s, Proxmox VE, Ansible, OpenTofu, CapRover, Dokku) |
| 110 | best open source identity and access management | `/categories/identity-access/` | LIVE — links 8 identity tools (Keycloak, Zitadel, Authelia, Authentik, FreeIPA, OpenLDAP, Vaultwarden, Passbolt) |
| 111 | best self-hosted email server for business | `/categories/email-calendar-contacts/` | LIVE — links 8 mail/groupware tools (mailcow, iRedMail, Mailu, SOGo, Modoboa, Roundcube, Radicale, DAViCal) |
| 112 | best open source team chat for business | `/categories/communication-meetings/` | LIVE — links 8 chat/meeting tools (Element/Matrix, Synapse, Mattermost, Rocket.Chat, Zulip, Jitsi, BigBlueButton, Mumble) |
| 113 | best open source business intelligence tools | `/categories/bi-dashboards/` | LIVE — links 8 BI tools (Metabase, Superset, Grafana, Lightdash, Cube, Evidence, Redash, Rill) |
| 114 | best backup software for small business | `/categories/backup-resilience/` | LIVE — links 8 backup tools (restic, BorgBackup, Kopia, Duplicati, UrBackup, Velero, Rclone, Syncthing) |
| 115 | best self-hosted AI tools for business | `/categories/ai-agents/` | LIVE — links 8 AI tools (Ollama, LocalAI, Open WebUI, LibreChat, AnythingLLM, Langfuse, Dify, Flowise) |
| 116 | best privacy-friendly web analytics | `/categories/web-analytics/` | LIVE — links 6 analytics tools (Matomo, Plausible CE, Umami, PostHog, Countly, Open Web Analytics) |
| 117 | best open source internal tools builder | `/categories/internal-tools/` | LIVE — links 6 builders (Appsmith, Budibase, ToolJet, Baserow, NocoDB, Directus) |

---

## Thin-Category Hubs Grown To Threshold (2026-07-01)

Five categories that were seeded but too thin to publish (1-2 tools each) were grown to 5 published tool profiles each and their hubs published. Each owns a distinct head term; sovereignty/EU + open-source angle. ai-productivity (#101) was deliberately left unpublished per strategy (avoids AI-tool-directory drift).

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 124 | best secure cloud storage for business | `/categories/file-storage/` | LIVE — 5 tools (Proton Drive, Tresorit, Filen, Seafile, ownCloud) |
| 125 | best email marketing software for small business | `/categories/email-marketing/` | LIVE — 5 tools (MailerLite, Mautic, Mailchimp, Keila, Listmonk) |
| 126 | best self-hosted developer platform | `/categories/developer-platforms/` | LIVE — 5 tools (Gitea, Forgejo, GitLab CE, Woodpecker CI, Jenkins) |
| 127 | best online form builder for small business | `/categories/forms/` | LIVE — 5 tools (Typeform, Tally, LimeSurvey, Jotform, Formbricks) |
| 128 | best open source CMS for small business | `/categories/cms-publishing/` | LIVE — 5 tools (WordPress, Ghost, Payload, Kirby, Strapi) |

---

## Self-Hosting And Open-Source Decision Guides

Cross-cutting decision guides that sit above the FOSS category hubs and tool profiles: they help a buyer decide whether control is worth the operating burden before they shortlist a self-hostable or open-source tool. Each owns a distinct decision query and links into the relevant hubs and diligence checklists.

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 121 | when to self-host software | `/guides/when-should-smb-self-host-software/` | LIVE — published 2026-07-01 |
| 122 | open source business software checklist | `/guides/open-source-business-software-checklist/` | LIVE — published 2026-07-01 |
| 123 | managed cloud vs self-hosted software | `/guides/managed-cloud-vs-self-hosted-software/` | LIVE — published 2026-07-01 |

---

## German Cluster (/de/, gated)

German pages target German queries — they do **not** cannibalize their English counterparts because the query language differs. They are gated by the product.md trigger (see plan note D).

| Plan # | Primary keyword | Page (proposed slug) | Status |
|---:|---|---|---|
| 106 | beste CRM Systeme kleine Unternehmen | `/de/kategorien/crm/` | PLANNED — gated (entity route) |
| 107 | DSGVO CRM | `/de/ratgeber/dsgvo-crm/` | PLANNED — gated |
| 108 | HubSpot Alternative | `/de/alternativen/hubspot-alternative/` | PLANNED — gated |

---

## Draft Tool Backlog From FOSS Plan

These rows reserve draft tool-profile queries created from the FOSS candidate backlog. They are `AUTHORED` but unpublished because the corresponding tool records use `published: false` and the markdown files use `status: draft`.

| Primary keyword | Page | Status |
|---|---|---|
| StackStorm review | `/tools/stackstorm/` | AUTHORED (draft) |
| Odoo Community review | `/tools/odoo-community/` | AUTHORED (draft) |
| ERPNext review | `/tools/erpnext/` | AUTHORED (draft) |
| Dolibarr review | `/tools/dolibarr/` | AUTHORED (draft) |
| YetiForce review | `/tools/yetiforce/` | AUTHORED (draft) |
| Vtiger CRM Community review | `/tools/vtiger-crm-community/` | AUTHORED (draft) |
| ownCloud review | `/tools/owncloud/` | AUTHORED (draft) |
| Seafile review | `/tools/seafile/` | AUTHORED (draft) |
| ONLYOFFICE Docs review | `/tools/onlyoffice-docs/` | AUTHORED (draft) |
| Collabora Online review | `/tools/collabora-online/` | AUTHORED (draft) |
| Etherpad review | `/tools/etherpad/` | AUTHORED (draft) |
| HedgeDoc review | `/tools/hedgedoc/` | AUTHORED (draft) |
| DokuWiki review | `/tools/dokuwiki/` | AUTHORED (draft) |
| XWiki review | `/tools/xwiki/` | AUTHORED (draft) |
| MediaWiki review | `/tools/mediawiki/` | AUTHORED (draft) |
| Logseq review | `/tools/logseq/` | AUTHORED (draft) |
| Joplin Server review | `/tools/joplin-server/` | AUTHORED (draft) |
| Papercups review | `/tools/papercups/` | AUTHORED (draft) |
| Helpy review | `/tools/helpy/` | AUTHORED (draft) |
| UVdesk Community review | `/tools/uvdesk-community/` | AUTHORED (draft) |
| osTicket review | `/tools/osticket/` | AUTHORED (draft) |
| Mibew Messenger review | `/tools/mibew-messenger/` | AUTHORED (draft) |
| Matomo review | `/tools/matomo/` | AUTHORED (draft) |
| Plausible Community Edition review | `/tools/plausible-community-edition/` | AUTHORED (draft) |
| Umami review | `/tools/umami/` | AUTHORED (draft) |
| PostHog review | `/tools/posthog/` | AUTHORED (draft) |
| Countly Community review | `/tools/countly-community/` | AUTHORED (draft) |
| Open Web Analytics review | `/tools/open-web-analytics/` | AUTHORED (draft) |
| Keila review | `/tools/keila/` | AUTHORED (draft) |
| Listmonk review | `/tools/listmonk/` | AUTHORED (draft) |
| Metabase review | `/tools/metabase/` | AUTHORED (draft) |
| Apache Superset review | `/tools/apache-superset/` | AUTHORED (draft) |
| Redash review | `/tools/redash/` | AUTHORED (draft) |
| Grafana review | `/tools/grafana/` | AUTHORED (draft) |
| Evidence review | `/tools/evidence/` | AUTHORED (draft) |
| Lightdash review | `/tools/lightdash/` | AUTHORED (draft) |
| Cube review | `/tools/cube/` | AUTHORED (draft) |
| Rill review | `/tools/rill/` | AUTHORED (draft) |
| Keycloak review | `/tools/keycloak/` | AUTHORED (draft) |
| Authelia review | `/tools/authelia/` | AUTHORED (draft) |
| Authentik review | `/tools/authentik/` | AUTHORED (draft) |
| Zitadel review | `/tools/zitadel/` | AUTHORED (draft) |
| OpenLDAP review | `/tools/openldap/` | AUTHORED (draft) |
| FreeIPA review | `/tools/freeipa/` | AUTHORED (draft) |
| Vaultwarden review | `/tools/vaultwarden/` | AUTHORED (draft) |
| Passbolt Community review | `/tools/passbolt-community/` | AUTHORED (draft) |
| Restic review | `/tools/restic/` | AUTHORED (draft) |
| BorgBackup review | `/tools/borgbackup/` | AUTHORED (draft) |
| Kopia review | `/tools/kopia/` | AUTHORED (draft) |
| Duplicati review | `/tools/duplicati/` | AUTHORED (draft) |
| UrBackup review | `/tools/urbackup/` | AUTHORED (draft) |
| Syncthing review | `/tools/syncthing/` | AUTHORED (draft) |
| Rclone review | `/tools/rclone/` | AUTHORED (draft) |
| Velero review | `/tools/velero/` | AUTHORED (draft) |
| Docker review | `/tools/docker/` | AUTHORED (draft) |
| Kubernetes review | `/tools/kubernetes/` | AUTHORED (draft) |
| k3s review | `/tools/k3s/` | AUTHORED (draft) |
| Proxmox VE review | `/tools/proxmox-ve/` | AUTHORED (draft) |
| Ansible review | `/tools/ansible/` | AUTHORED (draft) |
| OpenTofu review | `/tools/opentofu/` | AUTHORED (draft) |
| CapRover review | `/tools/caprover/` | AUTHORED (draft) |
| Dokku review | `/tools/dokku/` | AUTHORED (draft) |
| Ollama review | `/tools/ollama/` | AUTHORED (draft) |
| LocalAI review | `/tools/localai/` | AUTHORED (draft) |
| Open WebUI review | `/tools/open-webui/` | AUTHORED (draft) |
| LibreChat review | `/tools/librechat/` | AUTHORED (draft) |
| AnythingLLM review | `/tools/anythingllm/` | AUTHORED (draft) |
| Dify review | `/tools/dify/` | AUTHORED (draft) |
| Langfuse review | `/tools/langfuse/` | AUTHORED (draft) |
| Flowise review | `/tools/flowise/` | AUTHORED (draft) |
| Kanboard review | `/tools/kanboard/` | AUTHORED (draft) |
| Redmine review | `/tools/redmine/` | AUTHORED (draft) |
| Wekan review | `/tools/wekan/` | AUTHORED (draft) |
| Focalboard review | `/tools/focalboard/` | AUTHORED (draft) |
| Element / Matrix review | `/tools/element-matrix/` | AUTHORED (draft) |
| Synapse review | `/tools/synapse/` | AUTHORED (draft) |
| Rocket.Chat review | `/tools/rocket-chat/` | AUTHORED (draft) |
| Zulip review | `/tools/zulip/` | AUTHORED (draft) |
| Mattermost Team Edition review | `/tools/mattermost-team-edition/` | AUTHORED (draft) |
| Jitsi Meet review | `/tools/jitsi-meet/` | AUTHORED (draft) |
| BigBlueButton review | `/tools/bigbluebutton/` | AUTHORED (draft) |
| Mumble review | `/tools/mumble/` | AUTHORED (draft) |
| Mailcow review | `/tools/mailcow/` | AUTHORED (draft) |
| Mailu review | `/tools/mailu/` | AUTHORED (draft) |
| Modoboa review | `/tools/modoboa/` | AUTHORED (draft) |
| iRedMail review | `/tools/iredmail/` | AUTHORED (draft) |
| Roundcube review | `/tools/roundcube/` | AUTHORED (draft) |
| SOGo review | `/tools/sogo/` | AUTHORED (draft) |
| Radicale review | `/tools/radicale/` | AUTHORED (draft) |
| DAViCal review | `/tools/davical/` | AUTHORED (draft) |
| Appsmith review | `/tools/appsmith/` | AUTHORED (draft) |
| Budibase review | `/tools/budibase/` | AUTHORED (draft) |
| ToolJet review | `/tools/tooljet/` | AUTHORED (draft) |
| NocoDB review | `/tools/nocodb/` | AUTHORED (draft) |
| Baserow review | `/tools/baserow/` | AUTHORED (draft) |
| Directus review | `/tools/directus/` | AUTHORED (draft) |
| Strapi review | `/tools/strapi/` | AUTHORED (draft) |
| Formbricks review | `/tools/formbricks/` | AUTHORED (draft) |
| GitLab Community Edition review | `/tools/gitlab-community-edition/` | AUTHORED (draft) |
| Forgejo review | `/tools/forgejo/` | AUTHORED (draft) |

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
