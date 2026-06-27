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
| Comparison | Structured evaluation of two or more tools |
| Page | Publishable URL generated from data and editorial content |
| Disclosure | Affiliate, sponsorship, or commercial relationship |
| Localization | Language-specific labels, summaries, and page content |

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

### Tool

Represents one software product.

Required fields:

```yaml
id: tool_hubspot_crm
vendor_id: vendor_hubspot
name: HubSpot CRM
slug: hubspot-crm
status: active
primary_category_id: category_crm
secondary_category_ids:
  - category_marketing_automation
  - category_customer_support
homepage_url: https://www.hubspot.com/products/crm
pricing_url: https://...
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
```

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
  eu_fit:
    value: 3
    reason: Strong EU customer base, but US vendor and cloud-first hosting.
  gdpr_clarity:
    value: 4
    reason: Public DPA and subprocessor documentation are available, but setup still requires buyer diligence.
  operational_usefulness:
    value: 5
    reason: Strong fit for small teams that want CRM, forms, email, and reporting in one system.
  ai_readiness:
    value: 4
    reason: AI features and integrations are developing quickly, with useful CRM context.
  automation_fit:
    value: 4
    reason: Broad integrations and workflow features, though advanced automation can require higher plans.
  complexity:
    value: 3
    reason: Easy to start, but portals can become complex as teams add hubs and automations.
  lock_in_risk:
    value: 4
    reason: Switching cost rises once forms, workflows, reporting, and marketing assets live inside HubSpot.
  cost_fit:
    value: 3
    reason: Entry plans are accessible, but costs can rise materially with contacts, seats, and hubs.
```

Use 1-5 scores:

| Score | Meaning |
|---|---|
| 1 | Poor fit or high concern |
| 2 | Weak fit with important caveats |
| 3 | Usable, but trade-offs matter |
| 4 | Strong fit for the context |
| 5 | Excellent fit and clear recommendation |

### Score Dimensions

| Dimension | Meaning |
|---|---|
| EU fit | Vendor, hosting, billing, legal clarity, and DACH/EU relevance |
| GDPR clarity | Practical compliance confidence based on public documentation |
| Operational usefulness | Real-world usefulness for small teams |
| AI readiness | Ability to support AI workflows, assistants, and knowledge access |
| Automation fit | APIs, webhooks, integrations, and workflow compatibility |
| Complexity | Setup, maintenance, and technical burden |
| Lock-in risk | Switching cost and data portability |
| Cost fit | Pricing transparency and total cost for small teams |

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
- first_party_testing
- user_interview
- changelog

### Review

A review records when an entity was evaluated.

```yaml
id: review_2026_06_hubspot_crm
entity_type: tool
entity_id: tool_hubspot_crm
reviewed_at: 2026-06-27
reviewed_by: Simon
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
last_published_at: 2026-06-27
```

Page types:

- tool_profile
- vendor_profile
- category_guide
- comparison
- alternative
- stack_guide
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
