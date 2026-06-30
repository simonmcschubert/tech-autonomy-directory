# Evergreen Content Plan: Sovereignty, Privacy, And Resilience

## Purpose

This is the evergreen editorial roadmap for the directory after the sovereignty pivot. It supersedes the deprecated archive files `working/done/content-plan-100.md`, `working/done/current-content-sprint.md`, and `working/done/sovereignty-new-content-plan.md` as the planning file for new content.

The product is now a practical sovereignty-aware software stack decision toolbox for European SMBs. New content should help a buyer decide whether a tool or stack is sovereign enough for the use case, privacy posture, operating capacity, and recovery needs of a small European team.

The durable editorial lens is practical control:

- Where does sensitive data go, and who governs it?
- What evidence exists for privacy posture: DPA, subprocessors, hosting, data residency, jurisdiction, source records, and reviewed dates?
- Can the team export, back up, migrate, and recover without heroic effort?
- Does the tool reduce or increase vendor concentration and workflow lock-in?
- Can automations and agents be governed with approvals, logs, rollback, and narrow blast radius?
- What operational burden comes with more control: self-hosting, maintenance, admin skill, upgrade responsibility, backup ownership, and security ownership?

## Editorial Rules

- Start with the practical answer.
- Use "sovereign enough" framing where appropriate; avoid absolutist claims.
- Do not certify GDPR compliance, security, sovereignty, or legal suitability.
- Prefer sourced evidence over trust language.
- Treat open source, self-hosting, EU headquarters, and EU hosting as useful signals, not automatic wins.
- Name the operational cost of control.
- Make export, backup, lock-in, recovery, auditability, and vendor concentration visible.
- Keep AI and agent readiness, but frame it as governance: safe actions, approvals, logs, rollback, and limited blast radius.
- Register every publishable route in `docs/seo-keyword-map.md` before publishing.
- Keep `seo.primary_query` exactly aligned with the keyword map.
- Add full SEO/AEO frontmatter, a direct answer near the top, visible last-updated metadata, at least one decision table, and relevant internal links.

## Current Reality

As of 2026-06-30, the repo already has the first sovereignty foundation live or prepared:

- CRM category, CRM tool profiles, CRM comparisons, and CRM alternatives.
- `/guides/gdpr-compliant-crm/`
- `/guides/digital-sovereignty-software-stack-smb/`
- `/guides/software-sovereignty-checklist-smb/`
- `/guides/resilient-software-stack-smb/`
- Methodology notes for GDPR conformity, lock-in risk, source review, costs, complexity, ease of use, modern UI, European context, and AI readiness.
- Automation source records, review records, scorecards, sovereignty notes, and use-case data for n8n, Make, Zapier, and Activepieces.
- **82 FOSS and open-core tool profiles** researched and published on 2026-06-30, covering support desk, analytics, BI, identity, backup/recovery, deployment foundations, AI workbench, communication, and internal tools clusters. Each has real-world scorecard data (pricing, jurisdiction, GDPR evidence, agent operability), a full 6-section editorial body, and at least one source file. Buckets 5–11, 13, and 15 in the FOSS candidate backlog are now fully published; see the backlog table below.
- **15 category hubs live** (2026-06-30): crm, project-management, customer-support, knowledge-base, automation, workspace-suites, infrastructure-hosting, identity-access, email-calendar-contacts, communication-meetings, bi-dashboards, backup-resilience, ai-agents, web-analytics, internal-tools. Each is an answer-first, sovereignty-lens guide that links the live tools in its cluster, giving the published profiles a crawlable home. Keyword owners registered in `docs/seo-keyword-map.md` (#109–117 for the new FOSS hubs). The remaining ~11 categories (file-storage, email-marketing, developer-platforms, ai-productivity, forms, cms-publishing, search, monitoring-logs, databases, commerce, accounting-invoicing) stay `published: false` until each has ≥~5 live tool profiles — too thin to publish credibly. Next content step for these clusters: spoke comparisons and alternatives between the now-published tools.
- The automation cluster still needs more true FOSS/open-source tools before the category hub should publish as sovereignty-aware. n8n is source-available rather than cleanly FOSS; Make and Zapier are proprietary hosted benchmarks. Add popular open-source options such as Huginn, Node-RED, Activepieces, Windmill, Automatisch, and Kestra before treating the hub as credible for open-source/control intent.

The main content job is no longer breadth. The job is to make sovereignty, privacy, resilience, portability, and governed automation the first decision lens across the highest-value clusters.

## Active Production Sprint

This sprint is the next content-production slice. It assumes product positioning is committed and automation data has been source-refreshed for n8n, Make, Zapier, and Activepieces. Before publishing the automation hub, add source records and tool records for the most relevant FOSS/open-source automation options.

These are the content tasks moved out of completed implementation plans. Do not reopen the archived sprint, backlog, or MVP plan files for page creation.

| Order | Page | Route | Primary Keyword | Job | Links To |
|---:|---|---|---|---|---|
| 1 | How We Score Software Sovereignty Fit | `/guides/software-sovereignty-score/` | `software sovereignty score` | Define the public scoring lens for sovereignty fit. | `/methodology/`, sovereignty checklist, CRM hub, automation hub when live |
| 2 | Data Residency vs Vendor Jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | `data residency vs jurisdiction` | Explain a recurring buyer confusion used across privacy and sovereignty pages. | GDPR CRM guide, sovereignty checklist, vendor diligence checklist |
| 3 | Vendor Diligence Checklist For European SMB Software | `/guides/vendor-diligence-checklist-european-smb/` | `software vendor diligence checklist Europe` | Give buyers a reusable procurement checklist for privacy, portability, and resilience. | Software sovereignty checklist, source-review methodology, data residency explainer |
| 4 | CRM Data Export And Migration Checklist | `/guides/crm-data-export-migration-checklist/` | `CRM data export checklist` | Support the CRM hub with portability, migration, and recovery content. | CRM hub, GDPR CRM guide, resilient stack checklist |
| 5 | Open Source Automation Tools For European SMBs | `/guides/open-source-automation-tools-smb/` | `open source automation tools` | Create the FOSS/source-available bridge before the broader automation hub. Distinguish true FOSS, source-available, and proprietary hosted tools. | Software sovereignty checklist, managed cloud vs self-hosted guide when created, automation hub |
| 6 | Best Automation Tools For Privacy-Conscious European SMBs | `/categories/automation/` | `best automation tools for small business` | Publish the automation category through the sovereignty lens only after adding the open-source shortlist. | Sovereignty checklist, automation governance checklist, n8n vs Activepieces |
| 7 | n8n vs Activepieces For European SMBs | `/comparisons/n8n-vs-activepieces/` | `n8n vs Activepieces` | Compare dominant source-available automation with a more open-source automation platform. | Automation hub, open-source automation guide, software sovereignty checklist |
| 8 | n8n vs Make For European SMBs | `/comparisons/n8n-vs-make/` | `n8n vs Make` | Keep as a hosted-usability benchmark, but publish after the FOSS/open-source angle is covered. | Automation hub, software sovereignty checklist, managed cloud vs self-hosted guide when created |

### Sprint Gate

Before each sprint page goes live:

- Confirm the route and primary keyword already exist in `docs/seo-keyword-map.md`.
- Confirm no other live or planned page owns the same primary keyword.
- Add full SEO/AEO frontmatter.
- Render a direct answer near the top.
- Include visible last-updated metadata.
- Include at least one decision table.
- Include privacy/legal caveats where relevant.
- Make export, lock-in, recovery, and governance explicit.
- Link to at least one hub and two sibling or supporting pages.
- Run `npm run check`.

Automation hub scope decision: do not publish the hub as only n8n, Make, Zapier, and Activepieces. That mix overweights proprietary SaaS and underweights the open-source/control promise. The first automation hub should include n8n as the dominant source-available/self-hostable benchmark, proprietary hosted benchmarks Make and Zapier, and a real FOSS/open-source shortlist: Activepieces, Node-RED, Huginn, Windmill, Automatisch, and Kestra. Power Automate and Relay.app can wait.

## Not Content Work

Keep implementation tasks out of this file:

- Generated HTML validation, reusable related-question rendering, article source-list rendering, schema hardening, and future hreflang support stay in `working/seo-aeo-implementation.md`.
- Completed pivot, backlog, and sprint planning files stay archived in `working/done/`.

## P0: Sovereignty Core

These pages define the product category and support every later recommendation.

| Priority | State | Page | Route | Primary Keyword | Action |
|---|---|---|---|---|---|
| P0 | Live | Digital Sovereignty Software Stack For European SMBs | `/guides/digital-sovereignty-software-stack-smb/` | `digital sovereignty software stack SMB` | Keep as the central pillar. Improve with stack layers, defaults, acceptable compromises, and avoid-if guidance as data matures. |
| P0 | Live | Software Sovereignty Checklist For European SMBs | `/guides/software-sovereignty-checklist-smb/` | `software sovereignty checklist SMB` | Use as the standard diligence link from tool profiles, comparisons, alternatives, and category guides. |
| P0 | Live | Resilient SMB Software Stack Checklist | `/guides/resilient-software-stack-smb/` | `resilient software stack SMB` | Keep expanding with concrete export, backup, migration, recovery, and vendor concentration examples. |
| P0 | Planned | How We Score Software Sovereignty Fit | `/guides/software-sovereignty-score/` | `software sovereignty score` | Publish as the public explanation of the new evaluation lens. |
| P0 | Planned | Data Residency vs Vendor Jurisdiction | `/guides/data-residency-vs-vendor-jurisdiction/` | `data residency vs jurisdiction` | Clarify hosting location, legal jurisdiction, subprocessors, and buyer diligence. |
| P0 | Planned | Vendor Diligence Checklist For European SMB Software | `/guides/vendor-diligence-checklist-european-smb/` | `software vendor diligence checklist Europe` | Turn trust positioning into procurement steps. |
| P0 | Existing methodology | GDPR conformity | `/methodology/gdpr-conformity/` or methodology index section | `none` | Keep as methodology support; do not compete with GDPR CRM guide. |
| P0 | Existing methodology | Lock-in risk | `/methodology/lock-in-risk/` or methodology index section | `none` | Make lock-in a first-class sovereignty dimension. |

## P0: CRM Cluster

CRM remains the first category because it holds customer data and has the strongest existing asset base.

| Priority | State | Page | Route | Primary Keyword | Sovereignty Job |
|---|---|---|---|---|---|
| P0 | Live | Best CRM Software For Privacy-Conscious European SMBs | `/categories/crm/` | `best CRM software for small business` | Keep the broad category keyword while making privacy, data control, export, and agent governance the differentiator. |
| P0 | Live | GDPR CRM Buyer Diligence Guide | `/guides/gdpr-compliant-crm/` | `GDPR compliant CRM` | Expand beyond compliance language into DPA, subprocessors, hosting, export, automation risk, and legal review caveats. |
| P0 | Live | Brevo CRM vs HubSpot CRM | `/comparisons/brevo-crm-vs-hubspot-crm/` | `Brevo CRM vs HubSpot` | Make the sovereignty trade-off explicit: EU-oriented communication suite versus broad US-led growth platform. |
| P0 | Live | Pipedrive vs Zoho CRM | `/comparisons/pipedrive-vs-zoho-crm/` | `Pipedrive vs Zoho CRM` | Emphasize focused European footprint versus broader suite and data-sprawl governance. |
| P0 | Live, refresh next | HubSpot Alternatives For European SMBs | `/alternatives/hubspot-alternative/` | `HubSpot alternative` | Rework around cost, lock-in, privacy posture, data export, and simpler governance. |
| P0 | Live, refresh next | Pipedrive Alternatives For European SMBs | `/alternatives/pipedrive-alternative/` | `Pipedrive alternative` | Rework around teams needing stronger EU/data-control signals or broader operating stack needs. |
| P0 | Planned | CRM Data Export And Migration Checklist | `/guides/crm-data-export-migration-checklist/` | `CRM data export checklist` | Add portability and resilience support for the CRM hub. |
| P1 | Planned | CRM Data Minimisation Checklist | `/guides/crm-data-minimisation-checklist/` | Add to keyword map before publishing | Practical privacy guidance for CRM operators; only publish if distinct from GDPR CRM and export checklist. |

## P1: Automation Governance And Control

Automation is the strongest next cluster because it moves data between systems and amplifies bad permissions, bad data, and bad recovery paths.

| Priority | State | Page | Route | Primary Keyword | Sovereignty Job |
|---|---|---|---|---|---|
| P1 | Data ready | Best Automation Tools For Privacy-Conscious European SMBs | `/categories/automation/` | `best automation tools for small business` | Publish as a sovereignty-aware shortlist: self-hostable control, hosted convenience, logs, approvals, data flows, and rollback. |
| P1 | Draft/data ready | n8n profile | `/tools/n8n/` | `n8n review` | Prioritize because self-hosting and workflow ownership are central to the pivot. |
| P1 | Draft/data ready | Activepieces profile | `/tools/activepieces/` | `Activepieces review` | Cover open-source/self-hostable automation with license, hosting, and maintenance caveats. |
| P1 | New data needed | Node-RED profile | `/tools/node-red/` | `Node-RED review` | Popular Apache-2.0 low-code/event-driven automation option; useful FOSS benchmark for teams that can handle more technical setup. |
| P1 | New data needed | Huginn profile | `/tools/huginn/` | `Huginn review` | Popular MIT-licensed agent/workflow automation project; useful for self-hosted monitoring and event automation caveats. |
| P1 | New data needed | Windmill profile | `/tools/windmill/` | `Windmill review` | Popular developer-oriented open-source workflow/internal-tool platform; useful when scripts, workflows, and approval UIs matter. |
| P1 | New data needed | Automatisch profile | `/tools/automatisch/` | `Automatisch review` | Open-source Zapier alternative; useful SMB-friendly FOSS comparison point if license/cloud boundary checks out. |
| P1 | New data needed | Kestra profile | `/tools/kestra/` | `Kestra review` | Popular Apache-2.0 orchestration platform; include as a more technical workflow/orchestration option, not a simple Zapier replacement. |
| P1 | Draft/data ready | Make profile | `/tools/make/` | `Make review` | Use as a pragmatic EU-cloud benchmark, not a sovereignty-perfect option. |
| P1 | Draft/data ready | Zapier profile | `/tools/zapier/` | `Zapier review` | Cover ecosystem reach, US-cloud reliance, governance burden, and export/workflow portability limits. |
| P1 | Planned | Open Source Automation Tools For European SMBs | `/guides/open-source-automation-tools-smb/` | `open source automation tools` | Explain true FOSS vs source-available vs proprietary hosted automation, and shortlist n8n, Activepieces, Node-RED, Huginn, Windmill, Automatisch, and Kestra with caveats. |
| P1 | Planned | n8n vs Activepieces For European SMBs | `/comparisons/n8n-vs-activepieces/` | `n8n vs Activepieces` | Compare source-available dominance with a more open-source automation platform and practical maintenance trade-offs. |
| P1 | Planned | Activepieces vs Node-RED | `/comparisons/activepieces-vs-node-red/` | `Activepieces vs Node-RED` | Compare SMB-friendly workflow automation with technical event-driven automation. |
| P1 | Planned | n8n vs Make For European SMBs | `/comparisons/n8n-vs-make/` | `n8n vs Make` | Compare control and maintenance burden against hosted usability. |
| P1 | Planned | n8n vs Zapier | `/comparisons/n8n-vs-zapier/` | `n8n vs Zapier` | Compare self-hostable control against the largest hosted ecosystem. |
| P1 | Planned | Zapier Alternatives For Privacy-Conscious Teams | `/alternatives/zapier-alternative/` | `Zapier alternative` | Reframe around cost, US-cloud reliance, data-flow governance, and self-hostable alternatives. |
| P1 | Planned | Automation Governance Checklist For European SMBs | `/guides/automation-governance-checklist/` | `automation governance checklist` | Define approvals, logs, rollback, ownership, and change review. |
| P1 | Planned | Agent-Assisted Lead Enrichment With Human Approval | `/agent-workflows/lead-enrichment-automation-crm/` | `lead enrichment automation CRM` | Center approval, audit, recovery, and narrow blast radius. |

## P1: Knowledge, Documentation, And Retrieval Resilience

Knowledge tools become sovereignty-relevant when they are the source for employees, support teams, and agents. This cluster should focus on ownership, export, source review, permissions, and stale-content recovery.

| Priority | State | Page | Route | Primary Keyword | Sovereignty Job |
|---|---|---|---|---|---|
| P1 | Data seeded | Best Knowledge Base Software For Privacy-Conscious European Teams | `/categories/knowledge-base/` | `best knowledge base software` | Publish through export, permissions, source review, stale-content recovery, and agent retrieval quality. |
| P1 | Draft | Slite profile | `/tools/slite/` | `Slite review` | Prioritize European-friendly focused knowledge base angle. |
| P1 | Draft | Nuclino profile | `/tools/nuclino/` | `Nuclino review` | Prioritize lightweight European option and export limits. |
| P1 | Draft | Confluence profile | `/tools/confluence/` | `Confluence review` | Cover data residency, self-hosting history, admin burden, and enterprise sprawl trade-offs. |
| P1 | Planned | Notion Alternatives For European SMBs | `/alternatives/notion-alternative/` | `Notion alternative` | Reframe around workspace lock-in, export, permissions, and knowledge ownership. |
| P1 | Planned | Notion vs Slite | `/comparisons/notion-vs-slite/` | `Notion vs Slite` | Compare broad workspace lock-in with focused knowledge operations. |
| P1 | Planned | Slite vs Nuclino | `/comparisons/slite-vs-nuclino/` | `Slite vs Nuclino` | Compare lightweight European knowledge options and portability limits. |
| P1 | Planned | Agent-Readable Knowledge Base Structure | `/guides/agent-readable-knowledge-base/` | `agent readable knowledge base` | Make it about cited retrieval, source governance, permissions, and stale-content control. |
| P1 | Planned | Knowledge Base Export And Backup Checklist | `/guides/knowledge-base-export-backup-checklist/` | Add to keyword map before publishing | Add resilience support for internal documentation and agent context. |

## P2: Workspace, Identity, And Core Files

Email, docs, identity, sharing, and access controls are foundational to sovereignty and resilience. This cluster should move ahead of generic project/support expansion.

| Priority | State | Page | Route | Primary Keyword | Sovereignty Job |
|---|---|---|---|---|---|
| P2 | Data seeded | Best Workspace Suites For European SMBs | `/categories/workspace-suites/` | `best workspace suite for small business` | Reframe around identity, admin controls, data residency signals, export, and ecosystem concentration. |
| P2 | Draft | Microsoft 365 profile | `/tools/microsoft-365/` | `Microsoft 365 review` | Cover admin controls, data residency signals, tenant governance, and lock-in. |
| P2 | Draft | Google Workspace profile | `/tools/google-workspace/` | `Google Workspace review` | Cover ease, ecosystem reliance, export, admin controls, and jurisdiction trade-offs. |
| P2 | Planned | Google Workspace vs Microsoft 365 For European SMBs | `/comparisons/google-workspace-vs-microsoft-365/` | `Google Workspace vs Microsoft 365` | Compare governance, admin burden, portability, identity controls, and ecosystem concentration. |
| P2 | Planned | Workspace Admin Controls Checklist For Small Teams | `/guides/workspace-admin-controls-checklist/` | Add to keyword map before publishing | Practical admin baseline for founders and IT generalists. |
| P2 | Planned | Email And Document Export Checklist | `/guides/email-document-export-checklist/` | Add to keyword map before publishing | Make portability concrete for the stack foundation. |

## P2: Open Source And Self-Hosting Without Ideology

These pages should be careful. The point is maintenance capacity and operational control, not open-source purity.

| Priority | State | Page | Route | Primary Keyword | Sovereignty Job |
|---|---|---|---|---|---|
| P2 | Planned | When Should A European SMB Self-Host Software? | `/guides/when-should-smb-self-host-software/` | Add to keyword map before publishing | Explain when control is worth maintenance, patching, backup, and security ownership. |
| P2 | Planned | Open Source Business Software Checklist | `/guides/open-source-business-software-checklist/` | Add to keyword map before publishing | Convert open-source interest into procurement-grade diligence. |
| P2 | Planned | Managed Cloud vs Self-Hosted Software | `/guides/managed-cloud-vs-self-hosted-software/` | Add to keyword map before publishing | Support automation, knowledge, workspace, and CRM tool profiles. |

## FOSS Tool Candidate Backlog

All tools in this backlog are `Open`. Bucket order is the working priority for data creation, source review, and later profile or category-page decisions. Inclusion here is not a recommendation yet; each tool still needs license verification, source records, vendor/project diligence, export and backup review, maintenance-burden notes, and agent-governance assessment before publishing.

| Bucket | Priority | State | Bucket Name | Tools |
|---:|---|---|---|---|
| 1 | P0 | Open | Automation And Agent Control Core | n8n, Activepieces, Node-RED, Huginn, Windmill, Kestra, Automatisch, StackStorm |
| 2 | P0 | Open | CRM And ERP Operating Systems | Odoo Community, ERPNext, Dolibarr, SuiteCRM, EspoCRM, Twenty, YetiForce, Vtiger CRM Community |
| 3 | P0 | Partial | Files, Workspace, And Docs Control | Nextcloud, ownCloud, Seafile, CryptPad, ONLYOFFICE Docs, Collabora Online, Etherpad, HedgeDoc |
| 4 | P0 | Open | Knowledge Base And Wiki Ownership | BookStack, Wiki.js, Outline, DokuWiki, XWiki, MediaWiki, Logseq, Joplin Server |
| 5 | P0 | Published | Support Desk And Customer Conversation Data | Zammad, FreeScout, Chatwoot, Papercups, Helpy, UVdesk Community, osTicket, Mibew Messenger |
| 6 | P0 | Published | Analytics And Product Telemetry | Matomo, Plausible Community Edition, Umami, PostHog, Countly Community, Open Web Analytics, Keila, Listmonk |
| 7 | P0 | Published | BI And Operational Reporting | Metabase, Apache Superset, Redash, Grafana, Evidence, Lightdash, Cube, Rill |
| 8 | P0 | Published | Identity, Access, And Secrets | Keycloak, Authelia, Authentik, Zitadel, OpenLDAP, FreeIPA, Vaultwarden, Passbolt Community |
| 9 | P1 | Published | Backup, Sync, And Recovery | Restic, BorgBackup, Kopia, Duplicati, UrBackup, Syncthing, Rclone, Velero |
| 10 | P1 | Published | Self-Hosted Deployment Foundations | Docker, Kubernetes, k3s, Proxmox VE, Ansible, Terraform/OpenTofu, CapRover, Dokku |
| 11 | P1 | Published | AI Workbench And Agent Runtime | Ollama, LocalAI, Open WebUI, LibreChat, AnythingLLM, Dify, Langfuse, Flowise |
| 12 | P1 | Open | Project And Delivery Management | OpenProject, Plane, Taiga, Leantime, Kanboard, Redmine, Wekan, Focalboard |
| 13 | P1 | Published | Communication And Team Chat | Element/Matrix, Synapse, Rocket.Chat, Zulip, Mattermost Team Edition, Jitsi Meet, BigBlueButton, Mumble |
| 14 | P1 | Open | Email, Calendar, And Contacts | Mailcow, Mailu, Modoboa, iRedMail, Roundcube, SOGo, Radicale, DAViCal |
| 15 | P1 | Published | Internal Tools And App Builders | Appsmith, Budibase, ToolJet, NocoDB, Baserow, Directus, Strapi, Formbricks |
| 16 | P1 | Partial | Developer Platforms And CI | GitLab Community Edition, Forgejo, Gitea, Gerrit, Jenkins, Woodpecker CI, Drone Community, Buildbot |
| 17 | P1 | Open | Databases, Search, And Durable Storage | PostgreSQL, MariaDB, MySQL Community, SQLite, Redis/Valkey, MinIO, OpenSearch, Meilisearch |
| 18 | P1 | Open | Monitoring, Logs, And Uptime | Prometheus, Grafana Loki, VictoriaMetrics, Netdata, Uptime Kuma, Zabbix, Icinga, Graylog Open |
| 19 | P2 | Open | Commerce, Invoicing, And Finance | Akaunting, Invoice Ninja, Crater, FrontAccounting, Firefly III, Saleor, Medusa, PrestaShop |
| 20 | P2 | Open | Publishing, CMS, And Public Web | WordPress, Ghost, Drupal, Grav, Directus CMS, Penpot, Matomo Tag Manager, YOURLS |
| 21 | P2 | Open | Forums, Communities, And Disclosure | Discourse, Flarum, GlobaLeaks, Erxes, PrivateBin, Standard Notes Server, Taskcafe, Vikunja |
| 22 | P2 | Open | Advanced Orchestration And Data Governance | Temporal, Apache Airflow, OpenMetadata, DataHub, Typesense, Qdrant, OpenCTI, Wazuh |
| 23 | P2 | Open | Ops Expansion And Hosting Simplicity | Proxmox Backup Server, Bareos, Coolify, YunoHost, Postal, Stalwart Mail Server, OhMyForm, LimeSurvey |
| 24 | P3 | Open | Developer Quality And Observability Expansion | SonarQube Community, Sentry Self-Hosted, OpenObserve, SigNoz, Mautic, LangChain, LlamaIndex, Solidus |
| 25 | P3 | Partial | Workspace And Knowledge Expansion | AppFlowy, AFFiNE, Trilium Notes, SilverBullet, Mailtrain, OroCRM, CiviCRM, WooCommerce |
| 26 | P3 | Open | Individual Endpoint Security And Diagnostics | [ClamAV](https://www.clamav.net/), [TaskExplorer](https://xanasoft.com/TaskExplorer/) ([GitHub](https://github.com/DavidXanatos/TaskExplorer)), [KnockKnock](https://objective-see.org/products/knockknock.html), [LuLu](https://github.com/objective-see/LuLu) |

## P3: Later Expansion

Defer these until the first sovereignty clusters prove demand through search impressions, internal clicks, or clear reader need:

- Project management category, unless the entry angle is work-management governance, permissions, client data exposure, and recovery.
- Customer support category, unless the entry angle is support data handling, AI reply governance, approvals, audit, and retention.
- AI productivity category, unless the entry angle is AI tool policy, data exposure, admin controls, and agent governance.
- HR and accounting software, because legal sensitivity and source-review burden are higher.
- German/DACH pages, unless query demand or English-page performance justifies localized intent.
- Reports and paid assets.
- Individual endpoint security and diagnostics tools, unless framed clearly as founder, freelancer, or technical-user resilience rather than default SMB stack infrastructure.

These topics are not deleted. They are no longer default next steps.

## Pages To Avoid Or Merge

Drop, merge, or pause these as standalone priorities:

- Generic "best project management tools small business" until there is a sovereignty-specific route into the topic.
- Generic "best customer support software small business" until support data handling and AI reply governance become a focused cluster.
- Broad "best AI productivity tools business" because it pulls the product back toward AI-tool directory territory.
- Generic CRM buying guides that do not add sovereignty, privacy, resilience, migration, or governance insight.
- Methodology explainers that duplicate existing methodology without becoming public, useful, and linkable.
- German translations that mirror English pages without DACH-specific search intent.
- Thin "European alternative to X" pages where the answer is only geography.

## QA Checklist

Use this checklist before publishing or materially revising any planned page:

- The page answers the buyer question in the first screen.
- The sovereignty claim is sourced, caveated, or removed.
- The recommendation names best-for, avoid-if, and the main compromise.
- The page covers privacy posture, jurisdiction, hosting/data residency, export/backup, lock-in, and recovery where relevant.
- The page distinguishes factual evidence from editorial judgment.
- Agent or automation advice includes approval boundaries and recovery paths.
- Internal links point to the sovereignty pillar, relevant category, methodology, and sibling pages.
- SEO/AEO fields match the visible recommendation.
- Schema matches visible content.
- `npm run check` passes.

## Maintenance Protocol

- Treat this file as the evergreen content plan.
- Keep `docs/seo-keyword-map.md` as the authoritative primary-keyword register.
- When a planned page changes route, keyword, priority, or status, update this file and the keyword map together.
- When a sprint completes, move the next highest-sovereignty items into the active production sprint section instead of creating a separate sprint file.
- Review this plan quarterly against Search Console and internal navigation data.
