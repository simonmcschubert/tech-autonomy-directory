# Data Model

## Purpose

The data model is the product foundation. It should support static publishing now and a database-backed product later without changing the conceptual model.

The core asset is not the website. It is the maintained dataset plus the editorial judgment attached to that data.

## Design Principles

- Separate facts from editorial judgment.
- Store sources for claims that can become outdated.
- Store scores with explanations, not only numbers.
- Model vendors separately from tools.
- Model use cases and categories separately from pages.
- Make localization explicit, not bolted on later.
- Keep stable IDs independent from URL slugs.
- Make every public recommendation traceable to data, sources, and review dates.

## Entity Overview

| Entity | Role |
|---|---|
| Vendor | Company or organization behind one or more tools |
| Tool | Software product evaluated by the directory |
| Category | Primary software market, such as CRM or automation |
| Capability | Specific feature or functional ability |
| Use Case | Buyer job, workflow, or operating context |
| Segment | Audience type, such as SMB, nonprofit, agency, SaaS |
| Scorecard | Editorial evaluation of a tool for a context |
| Source | Evidence used for factual claims |
| Review | Point-in-time review event and freshness signal |
| Stack | Recommended bundle of tools for a use case |
| Agent Workflow | Delegated or semi-delegated operating workflow |
| Comparison | Structured evaluation of two or more tools |
| Page | Publishable URL generated from data and editorial content |
| Disclosure | Affiliate, sponsorship, or commercial relationship |
| Localization | Language-specific labels, summaries, and page content |

## Taxonomy Model

European-alternative directories usually expose many product categories because category pages are their main acquisition surface. This project should keep categories more controlled and use aliases, tags, use cases, and filters for breadth.

### Category Group

Represents a broad navigation cluster. Category groups are optional in the data layer but should become the main directory navigation structure once the category list grows.

```yaml
id: group_workspace_docs_knowledge
name: Workspace, Docs, and Knowledge
slug: workspace-docs-knowledge
description: Tools for everyday collaboration, files, documents, notes, wikis, and shared knowledge.
sort_order: 10
```

Recommended category groups:

| Group ID | Navigation Label | Initial Stable Categories | Incorporation Guidance |
|---|---|---|---|
| `group_workspace_docs_knowledge` | Workspace, Docs, and Knowledge | Workspace Suites, Knowledge Base | Merge "Workspace, Files, Docs" and "Knowledge Base, Wiki, Notes" into one group. Keep file storage, docs, wiki, notes, and office suites as separate categories only when there is enough tool coverage. |
| `group_customer_operations` | Customer Operations | CRM, Customer Support | Use for CRM, customer support, live chat, service desk, and later ERP/business operations. ERP should not become a category until there is evaluated SMB coverage. |
| `group_finance_commerce` | Finance and Commerce | none initially | Future group for accounting, invoicing, payments, commerce, subscriptions, and e-signature. High SMB value, but add after sourced tool coverage exists. |
| `group_work_management` | Work Management | Project Management | Use for project, product, task, roadmap, work management, and delivery tools. Product management can start as an alias unless it has dedicated coverage. |
| `group_automation_low_code` | Automation, Integration, and Low-Code | Workflow Automation | Strong fit for the agent-first positioning. Use for automation, iPaaS, low-code, no-code, internal tools, forms, and lightweight databases. |
| `group_communications` | Communication, Meetings, and Community | none initially | Future group for team chat, meetings, community platforms, calendar/contact tools, and async communication. Keep email/calendar separate when it becomes foundational stack content. |
| `group_marketing_growth` | Marketing, Analytics, and Growth | none initially | Future group for email marketing, web analytics, marketing automation, SEO, forms, landing pages, and growth tools. Separate BI/data dashboards when the buyer intent is internal reporting rather than marketing measurement. |
| `group_data_internal_tools` | Data, BI, and Internal Tools | none initially | Future group for BI, dashboards, internal databases, search, storage, internal tools, and operational reporting. Use carefully; this can become too technical for the core SMB audience. |
| `group_developer_platforms` | Developer Platforms | none initially | Future technical group for Git, CI, developer platforms, package/deployment workflows, and app development. Lower priority unless developer-tool coverage grows. |
| `group_security_resilience` | Security and Resilience | none initially | High strategic fit. Use for identity, access, password management, backup, sync, resilience, privacy tooling, and security operations. |
| `group_infrastructure_ops` | Infrastructure and Ops | none initially | Future technical group for hosting, infrastructure, monitoring, logs, uptime, observability, and ops tooling. Keep narrowly SMB-operable. |
| `group_ai_agents` | AI, LLM Ops, and Agents | AI Productivity | Separate user-facing AI productivity tools from LLM operations, agent frameworks, evaluation, observability, and governance tools. |
| `group_public_web_publishing` | Public Web and Publishing | none initially | Future group for CMS, website builders, public publishing, forms, public analytics, and privacy-friendly public web tooling. Do not mix all privacy tools into this group. |

Initial stable category hubs should remain limited:

- CRM
- Workflow Automation
- Knowledge Base
- Customer Support
- Project Management
- Workspace Suites
- AI Productivity

Near-term expansion candidates:

- Identity and Access
- Backup and Resilience
- Accounting and Invoicing
- Email, Calendar, and Contacts
- Email Marketing
- Web Analytics
- Forms
- Internal Tools
- File Storage

Later expansion candidates:

- ERP
- Commerce
- BI and Dashboards
- Databases
- Search
- Developer Platforms
- Git and CI
- Infrastructure Hosting
- Monitoring and Logs
- LLM Ops
- Agent Platforms
- CMS and Publishing

Category groups may be broad. Categories should stay narrow, publishable, and backed by enough evaluated tools to support a useful guide.

### Category Alias and External Mapping

Categories should store common synonyms and external directory labels without turning every synonym into a new category.

```yaml
id: category_workspace_suites
name: Workspace Suites
slug: workspace-suites
group_id: group_workspace_docs_knowledge
aliases:
  - workspace
  - office suite
  - email and docs
  - document collaboration
external_category_mappings:
  - source_id: source_europe_alternatives_directory_2026_06
    label: Workspace
  - source_id: source_builtineu_directory_2026_06
    label: Productivity
buyer_question: Which workspace suite should a small European team use?
```

Use external mappings for competitor review, SEO research, and coverage gap analysis. Do not use them as primary navigation labels unless the category has enough evaluated tools and a publishable guide.

Future categories can be tracked without publishing a guide:

```yaml
id: category_accounting_invoicing
name: Accounting and Invoicing
slug: accounting-invoicing
group_id: group_finance_commerce
aliases:
  - accounting
  - invoicing
  - billing
  - payments
buyer_question: What is the best accounting and invoicing software for a small European business?
published: false
coverage_status: planned
```

Recommended `coverage_status` values:

- `active`: enough data and content to publish a category guide.
- `building`: tools exist in the dataset, but the guide is not ready.
- `planned`: useful taxonomy node, but not enough evaluated coverage yet.
- `archived`: no longer part of active directory development.

## Core Entities

### Vendor

Represents the company or organization behind tools.

Required fields:

```yaml
id: vendor_hubspot
name: HubSpot
website_url: https://www.hubspot.com
jurisdiction: United States
headquarters_country: US
eu_presence: true
privacy_url: https://...
dpa_url: https://...
subprocessor_url: https://...
```

Why it exists: vendor facts often apply across multiple tools and should not be duplicated on every tool profile.

Recommended fields:

```yaml
legal_region: us
contracting_entity:
  name: HubSpot Ireland Limited
  country: IE
  source_id: source_hubspot_legal_2026_06
eu_eea_vendor: false
country_confidence: sourced
```

Recommended values:

- `legal_region`: `eu_eea`, `uk`, `us`, `other`, `unknown`
- `eu_eea_vendor`: `true`, `false`, `unknown`
- `country_confidence`: `sourced`, `inferred`, `unknown`

Country and jurisdiction filters are useful discovery shortcuts, but they are not sovereignty scores. A tool can be EU-based and still have poor portability or weak governance; a non-EU vendor can still be a practical fit when data residency, contractual terms, export, and operating controls are strong enough for the use case.

### Tool

Represents one software product.

Required fields:

```yaml
id: tool_hubspot_crm
vendor_id: vendor_hubspot
name: HubSpot CRM
slug: hubspot-crm
status: active
published: true
primary_category_id: category_crm
secondary_category_ids:
  - category_marketing_automation
  - category_customer_support
homepage_url: https://www.hubspot.com/products/crm
pricing_url: https://...
license: proprietary
source_model: proprietary
launch_year: unknown
non_profit_discount:
  available: unknown
  details:
  source_id:
adoption:
  signal: unknown
  claimed_customer_count:
  source_id:
  notes: Replace with sourced evidence before publishing as a factual claim.
```

Recommended fields:

```yaml
hosting_model:
  - cloud
hosting_regions:
  - us
  - eu_optional
open_source: false
self_hostable: false
free_plan: true
featured: false
recommended_badges:
  - best_for_simple_sales_crm
target_customer_size:
  min_employees: 1
  max_employees: 200
integrations:
  api: true
  webhooks: true
  zapier: true
  make: true
  n8n: partial
  data_export:
    csv: true
    api: true
    notes: Export depth depends on object type and plan.
sovereignty:
  data_residency_notes: EU region may require plan or account configuration.
  dpa_status: public
  subprocessor_status: public
  export_depth: standard
  backup_recovery_signal: partial
  portability_notes: Data exports are available, but workflow configuration may need manual rebuild.
  sovereignty_notes: Strong practical fit when the buyer accepts a managed cloud dependency.
agent_operability:
  api_quality: strong
  webhook_support: true
  oauth_support: true
  granular_permissions: partial
  audit_logs: true
  sandbox_environment: false
  bulk_actions: true
  reversible_actions: partial
  structured_data_quality: strong
  natural_language_interface: partial
  mcp_support: unknown
  automation_surfaces:
    - api
    - webhooks
    - native_workflows
    - zapier
    - make
    - n8n
```

License values should use stable option IDs:

- `proprietary`
- `MIT`
- `Apache-2.0`
- `GPL-2.0-only`
- `GPL-2.0-or-later`
- `GPL-3.0-only`
- `GPL-3.0-or-later`
- `LGPL-2.1-only`
- `LGPL-2.1-or-later`
- `LGPL-3.0-only`
- `LGPL-3.0-or-later`
- `AGPL-3.0-only`
- `AGPL-3.0-or-later`
- `BSD-2-Clause`
- `BSD-3-Clause`
- `0BSD`
- `ISC`
- `MPL-2.0`
- `EPL-2.0`
- `EUPL-1.2`
- `CDDL-1.0`
- `CDDL-1.1`
- `Artistic-2.0`
- `Zlib`
- `Unlicense`
- `CC0-1.0`

`source_model` should separate legal license strings from buyer-facing control posture.

Recommended values:

- `proprietary`
- `source_available`
- `open_core`
- `open_source`
- `community_project`

`launch_year` should be a four-digit year or `unknown`.

`non_profit_discount.available` values:

- `true`
- `false`
- `unknown`

`adoption.signal` values:

- `unknown`
- `niche`
- `growing`
- `established`
- `mainstream`
- `enterprise_standard`

Popularity claims should be stored as sourced adoption evidence, not unsourced ranking input. Use `adoption.claimed_customer_count` only when a source supports the number.

`agent_operability` stores factual and sourceable signals about whether agents can perceive, act, and be governed inside a tool. It is separate from scorecard judgment.

Stable values for quality-like fields:

- `unknown`
- `none`
- `weak`
- `partial`
- `strong`

Boolean-like fields should use `true`, `false`, `partial`, or `unknown` when public evidence is incomplete.

Automation surface values:

- `api`
- `webhooks`
- `native_workflows`
- `zapier`
- `make`
- `n8n`
- `mcp`
- `browser_only`

Agent-operability claims should be sourced from official API documentation, product documentation, security documentation, permission documentation, changelogs, or first-party testing notes.

`sovereignty` stores practical control signals. It should not be used to imply legal certification.

Recommended values:

- `dpa_status`: `public`, `on_request`, `not_found`, `unknown`
- `subprocessor_status`: `public`, `on_request`, `not_found`, `unknown`
- `export_depth`: `none`, `basic`, `standard`, `strong`, `unknown`
- `backup_recovery_signal`: `none`, `weak`, `partial`, `strong`, `unknown`

Use notes fields for buyer caveats, plan dependence, and migration realities. A visible "confirm during diligence" note is better than an unsourced confidence claim.

### Tool Filters

Represents the public browsing contract for the tools directory. Filter definitions live in `src/_data/toolFilters.yaml` so directory templates, client-side enhancements, and future database queries can share the same IDs and option vocabulary.

Each filter should define:

```yaml
id: hosting_region
label: Hosting region
type: multi_select
source:
  entity: tool
  field: hosting_regions
options:
  - value: eu
    label: EU hosting
```

Initial filter groups:

- Market: category, target team size, launch year, non-profit discount, free plan, and adoption signal.
- Vendor and jurisdiction: EU/EEA vendor, vendor region, and country where evidence is strong enough.
- Deployment and control: hosting model, hosting region, source model, license, open-source signal, self-hosting, DPA status, subprocessor status, export depth, and backup/recovery signal.
- Agent surfaces: API access, webhooks, automation surfaces, audit logs, permissions, sandbox support, and MCP support where evidence exists.
- Ratings: directory rating, GDPR conformity, sovereignty fit, agent readiness, agent governance, agent actionability, agent recovery, modern UI, ease of use, complexity, lock-in risk, and costs.

Filter option values should stay stable because they are intended for URLs, saved views, analytics, and later search indexes.

Public filters should be factual where possible and editorial where useful, but the UI should not blur the two. "EU vendor", "self-hostable", "open source", "DPA public", and "API access" are factual filters. "Directory rating", "GDPR conformity", "sovereignty fit", and "agent readiness" are editorial score filters and need score explanations.

### Category

Represents a software market.

```yaml
id: category_crm
name: CRM
slug: crm
parent_id: category_revenue_operations
buyer_question: What is the best CRM for a small European team?
```

Categories should be stable and limited. Tags can be flexible; categories should not sprawl.

### Capability

Represents a function a tool may provide.

```yaml
id: capability_workflow_automation
name: Workflow automation
capability_group: automation
```

Examples:

- Contact management
- Pipeline management
- Workflow automation
- Webhooks
- API access
- Knowledge base
- AI assistant
- Agent workflow support
- Human approval workflow
- Audit logs
- Granular permissions
- Sandbox environment
- Role-based permissions
- Data export
- EU data residency

### Use Case

Represents the job or context where a tool is evaluated.

```yaml
id: usecase_small_service_business_crm
name: CRM for a 5-person service business
category_ids:
  - category_crm
segment_ids:
  - segment_service_business
```

Use cases are important because there is rarely one best tool overall.

### Segment

Represents a buyer or organization type.

```yaml
id: segment_eu_smb
name: European SMB
employee_range: 3-50
region: EU
```

Useful segments:

- European SMB
- German SMB
- Agency
- Nonprofit
- SaaS startup
- Founder-led service business
- Operations team

## Evaluation Model

### Scorecard

A scorecard is an editorial evaluation of one tool in one context. Scores should be contextual, not universal.

```yaml
id: scorecard_hubspot_crm_eu_smb
entity_type: tool
entity_id: tool_hubspot_crm
context:
  category_id: category_crm
  segment_id: segment_eu_smb
  use_case_id: usecase_small_service_business_crm
review_id: review_2026_06_hubspot_crm
scores:
  directory_rating:
    value: 3
    reason: Powerful all-in-one CRM suite, but cost, lock-in, and GDPR diligence matter for small European teams.
  gdpr_conformity:
    value: 3
    reason: Public DPA and subprocessor documentation are available, but the US-led cloud platform requires careful setup and data-flow review.
  agent_readiness:
    value: 4
    reason: Rich CRM context, APIs, workflows, and integrations make it a strong base for agent-assisted operations.
  agent_governance:
    value: 3
    reason: Permissioning and audit surfaces are available, but small teams need deliberate setup before allowing agents to act broadly.
  agent_actionability:
    value: 4
    reason: Agents can create, update, route, and enrich many CRM records through structured interfaces and workflow tools.
  agent_recovery:
    value: 3
    reason: Export and history features help, but mistaken workflow actions can still require manual cleanup.
  modern_ui:
    value: 4
    reason: Mature and polished interface, though the breadth of the suite can make screens feel busy.
  ease_of_use:
    value: 3
    reason: Easy to start, but daily usability depends on keeping hubs, properties, lists, and workflows governed.
  complexity:
    value: 3
    reason: Easy to start, but portals can become complex as teams add hubs and automations.
  lock_in_risk:
    value: 4
    reason: Switching cost rises once forms, workflows, reporting, and marketing assets live inside HubSpot.
  costs:
    value: 4
    reason: Entry plans are accessible, but costs can rise materially with contacts, seats, and hubs.
```

Use 1-5 scores. For fit dimensions, higher is better. For burden dimensions such as complexity, lock-in risk, and costs, lower is better. The anchored definition of what each level means per dimension lives in `src/_data/rubrics.yaml` and is published at `/methodology/scoring-rubrics/`; score against the rubric so the same evidence lands on the same number. `validate-data.js` enforces that the rubric covers exactly the required dimensions.

#### directory_rating is derived, not hand-scored

`directory_rating` is **not** an independent judgement. It is the weighted roll-up of the other ten dimensions, defined once in `lib/rating.js`:

- Each sub-score is normalized so higher is better (burden dimensions — complexity, lock-in risk, costs — are flipped to `6 - value`).
- The normalized scores are combined with the EU-SMB weights (GDPR conformity `3`, lock-in risk `2.5`, costs `2`, agent readiness `2`, agent governance / actionability / recovery / ease of use / complexity `1.5` each, Modern UI `0.5`), then rounded to a 1-5 integer.

An editor may override the computed value by at most **1 point** when overall fit genuinely differs from the arithmetic (e.g. a capable but narrowly single-purpose tool). An override **must** carry `directory_rating.override_reason`. `validate-data.js` fails the build if a stored rating differs from the formula by more than 1, if a 1-point difference has no `override_reason`, or if a matching rating still carries a stale `override_reason`.

After changing any sub-score, refresh the ratings with `node scripts/recompute-ratings.js --apply` (run it without `--apply` first to preview). Do not hand-edit `directory_rating.value`; let the script set it.

#### Optional per-score fields

Each score may carry two optional fields. Existing scorecards without them stay valid; add them as evidence is gathered.

- `confidence`: `high`, `medium`, or `low` — the strength of the evidence behind the score. Use it to admit thin evidence instead of implying false precision. Rendered as a badge on the tool profile.
- `evidence`: a list of `{ source_id, claim, checked_at }` entries that tie this specific dimension to the source(s) backing it. `source_id` must reference a real source record; `claim` states what that source supports; `checked_at` is the date it was verified. This is what lets a reader see which source supports which dimension rather than trusting the number.

```yaml
  gdpr_conformity:
    value: 3
    confidence: medium
    reason: Self-hosting can keep data on buyer-controlled infrastructure; managed-cloud DPA and subprocessor status are unclear.
    evidence:
      - source_id: source_activepieces_overview_2026_06
        claim: Self-hosting is documented; the managed cloud's DPA and subprocessor list are not published on the vendor pages reviewed.
        checked_at: 2026-06-28
```

| Score | Meaning |
|---|---|
| 1 | Lowest fit or lowest burden, depending on dimension |
| 2 | Weak fit or low burden |
| 3 | Usable fit or moderate burden |
| 4 | Strong fit or high burden |
| 5 | Excellent fit or very high burden |

### Score Dimensions

| Dimension | Meaning |
|---|---|
| Directory rating | Weighted roll-up of the other ten dimensions (see "directory_rating is derived" above). Not hand-scored. |
| GDPR conformity | Practical suitability for GDPR-conscious use, based on vendor posture, data handling, and public legal material |
| Sovereignty fit | Practical control over jurisdiction, hosting/data residency, portability, admin controls, recovery, and vendor dependency |
| Agent readiness | Overall suitability as an operating environment for human-plus-agent work |
| Agent governance | Ability to constrain, approve, audit, and supervise agent actions |
| Agent actionability | Ability for agents to take useful actions through stable APIs, workflows, or integrations |
| Agent recovery | Ability to detect, reverse, or clean up mistaken agent actions |
| Modern UI | Whether the interface feels current, coherent, responsive, and visually clear |
| Ease of use | How easy the tool is to learn, use daily, and maintain without specialist admin help |
| Complexity | Setup, maintenance, and technical burden |
| Lock-in risk | Switching cost and data portability |
| Costs | Expected price level and total operating cost for small teams |

## Evidence Model

### Source

A source supports a factual claim.

```yaml
id: source_hubspot_dpa_2026_06
source_type: vendor_documentation
title: HubSpot Data Processing Agreement
url: https://...
publisher: HubSpot
accessed_at: 2026-06-27
applies_to:
  - vendor_hubspot
  - tool_hubspot_crm
claim_types:
  - privacy
  - gdpr
  - subprocessors
```

Source types:

- vendor_documentation
- pricing_page
- privacy_policy
- data_processing_agreement
- subprocessor_list
- product_documentation
- independent_review
- official_guidance
- official_regulation
- first_party_testing
- user_interview
- changelog

Source files are grouped by evidence role under `src/_data/sources/`:

- `provider-sites/`: first-party vendor or provider pages for one vendor or tool. Use these for product, pricing, privacy, DPA, subprocessor, hosting, export, API, and license claims about a specific provider.
- `directories-review-sites/`: directories, catalogues, and review/reference sites that can support discovery and market-reference claims across multiple tools or categories.
- `official-guidance/`: regulator, public authority, and standards-body sources used for reusable GDPR, security, resilience, processor, transfer, and diligence guidance.

Directory/review-site sources should help identify and cross-check tool coverage. They should not replace provider-site records for plan-specific features, legal pages, pricing, hosting, export, or API claims.

### Review

A review records when an entity was evaluated.

```yaml
id: review_2026_06_hubspot_crm
entity_type: tool
entity_id: tool_hubspot_crm
reviewed_at: 2026-06-27
review_status: current
next_review_due: 2026-09-27
source_ids:
  - source_hubspot_dpa_2026_06
  - source_hubspot_pricing_2026_06
```

Review status values:

- current
- needs_refresh
- outdated
- archived

## Recommendation Model

### Stack

A stack is a recommended bundle of tools for a specific use case.

```yaml
id: stack_low_complexity_service_business
name: Low-complexity stack for a 5-person service business
segment_id: segment_service_business
use_case_ids:
  - usecase_small_service_business_crm
recommendations:
  crm:
    tool_id: tool_pipedrive
    reason: Simple sales pipeline, low setup burden, good fit for small service teams.
  automation:
    tool_id: tool_make
    reason: Strong automation flexibility without self-hosting overhead.
  knowledge_base:
    tool_id: tool_notion
    reason: Fast setup and familiar team workspace, with lock-in caveats.
avoid_if:
  - You require strict EU-only hosting for all customer data.
  - You need advanced permissioning across a larger organization.
```

### Agent Workflow

An agent workflow describes a job that can be partially delegated to an AI agent across one or more tools.

```yaml
id: agent_workflow_crm_lead_enrichment
name: Agent-assisted CRM lead enrichment
segment_id: segment_service_business
use_case_id: usecase_small_service_business_crm
trigger:
  event: new_qualified_lead
  source_tool_id: tool_pipedrive
required_surfaces:
  - api
  - webhooks
  - audit_logs
  - human_approval
recommended_tools:
  crm:
    tool_id: tool_attio
    reason: Flexible data model and API access support structured enrichment.
delegation_boundary:
  agent_can:
    - Research company context.
    - Draft CRM field updates.
    - Suggest next actions.
  human_approval_required:
    - Sending outbound email.
    - Changing deal stage.
    - Deleting or merging records.
failure_modes:
  - Incorrect enrichment data.
  - Duplicate CRM records.
  - Unapproved follow-up messages.
recovery_notes: Keep field history, exports, and manual review queues available before broadening automation.
```

Agent workflows should make delegation boundaries explicit. They are not promises of autonomous operation.

### Comparison

A comparison evaluates tools against a buyer decision.

```yaml
id: comparison_hubspot_vs_pipedrive
tool_ids:
  - tool_hubspot_crm
  - tool_pipedrive
category_id: category_crm
primary_question: Should a small European team choose HubSpot or Pipedrive?
recommended_for:
  hubspot: Teams that want an integrated CRM and marketing platform.
  pipedrive: Teams that want simpler sales pipeline management.
```

## Publication Model

### Page

A page maps data and editorial content to a URL.

```yaml
id: page_hubspot_crm
language: en
url: /tools/hubspot-crm/
page_type: tool_profile
primary_entity_id: tool_hubspot_crm
canonical_url: /tools/hubspot-crm/
localized_versions:
  de: /de/tools/hubspot-crm/
hreflang:
  en: /tools/hubspot-crm/
  de: /de/tools/hubspot-crm/
  x_default: /tools/hubspot-crm/
seo:
  primary_query: HubSpot CRM review
  search_intent: comparison
  target_question: Is HubSpot CRM a good CRM for European SMBs?
  direct_answer: HubSpot CRM is a strong fit for small European teams that want CRM, forms, marketing workflows, reporting, and automation in one platform, but it needs governance because cost, complexity, and lock-in can rise as the portal becomes central.
  schema_type: SoftwareApplication
aeo:
  answer_summary: HubSpot CRM is strongest as an integrated commercial platform, not as the simplest low-admin CRM.
  follow_up_questions:
    - Is HubSpot CRM good for agent-assisted workflows?
    - What are the GDPR diligence points for HubSpot CRM?
    - Who should avoid HubSpot CRM?
last_published_at: 2026-06-27
```

SEO/AEO fields make page intent explicit for publishing, validation, analytics, and future schema generation. They should not replace visible page content; the direct answer and follow-up questions should also appear in rendered HTML when the page is online.

Page types:

- tool_profile
- vendor_profile
- category_guide
- comparison
- alternative
- stack_guide
- agent_workflow_guide
- methodology
- report

### Localization

Localization is not a translated copy of the whole database. English is the default and uses root URLs; localized pages use language prefixes such as `/de/`. Localize labels, summaries, slugs, and selected pages.

```yaml
entity_id: tool_hubspot_crm
language: de
localized_name: HubSpot CRM
localized_summary: CRM-Plattform fuer kleine Teams mit starkem Marketing-Fokus.
localized_slug: hubspot-crm
```

## Commercial Model

### Disclosure

Commercial relationships must be stored separately from editorial scores.

```yaml
id: disclosure_hubspot_affiliate
entity_type: tool
entity_id: tool_hubspot_crm
disclosure_type: affiliate
status: active
url: https://...
notes: Affiliate status must not influence ranking.
```

Disclosure types:

- affiliate
- sponsor
- paid_listing
- partner
- none
