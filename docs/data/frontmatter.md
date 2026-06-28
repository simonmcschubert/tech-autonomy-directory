# Frontmatter Templates

Use these templates as the starting point for data records and content pages. Values that point to other records should use stable IDs, not display names.

Content pages should include SEO/AEO frontmatter so each page has a clear search intent, target question, direct answer, schema target, and related follow-up questions. The goal is for every online page to be useful to human operators, search engines, and answer engines.

## Shared SEO/AEO Fields

Use these fields on online editorial content pages: tool profiles, vendor profiles, category guides, alternatives, comparisons, stack guides, methodology notes, and future reports.

```yaml
seo:
  primary_query: best CRM for small European business
  secondary_queries:
    - GDPR compliant CRM for small business
    - privacy conscious CRM Europe
  search_intent: comparison
  target_question: What is the best CRM for a privacy-conscious small European service business?
  direct_answer: Pipedrive is usually the safest first CRM for sales-led service teams that need a focused, exportable system they can govern. Brevo is stronger when communication and European vendor posture matter more, while Zoho and HubSpot need clearer admin ownership because their broader suites increase lock-in.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Start with the CRM your team can keep clean, export, govern, and recover before adding broad automation.
  follow_up_questions:
    - Which CRM has the lowest implementation burden?
    - Which CRM has the clearest data-export path?
    - What CRM data should an automation or agent be allowed to update?
```

`seo.direct_answer` should usually be 40-70 words and should answer `seo.target_question` directly. It should name the recommendation, audience, and main caveat before adding nuance.

`seo.search_intent` values:

- `best_tools`
- `comparison`
- `alternative`
- `how_to`
- `checklist`
- `definition`
- `pricing`
- `methodology`
- `troubleshooting`

`seo.schema_type` values:

- `Article`
- `FAQPage`
- `HowTo`
- `ItemList`
- `SoftwareApplication`
- `Review`
- `BreadcrumbList`

Schema must match visible page content. Do not use `FAQPage` unless the questions and answers appear on the page. Do not use `Review` unless the rating and review context are visible.

## Tool Data

File: `src/_data/tools/{slug}.yaml`

```yaml
id: tool_example
vendor_id: vendor_example
name: Example Tool
slug: example-tool
status: active
primary_category_id: category_crm
secondary_category_ids: []
homepage_url: https://example.com
pricing_url: https://example.com/pricing
license: proprietary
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
hosting_model:
  - cloud
hosting_regions:
  - eu
open_source: false
self_hostable: false
target_customer_size:
  min_employees: 1
  max_employees: 150
integrations:
  api: true
  webhooks: partial
  zapier: true
  make: true
  n8n: false
data_export:
  csv: true
  api: true
  notes: Check object coverage and plan limits before migration.
sovereignty:
  data_residency_notes: Confirm exact hosting and processing regions on the selected plan.
  dpa_status: unknown
  subprocessor_status: unknown
  export_depth: standard
  backup_recovery_signal: partial
  portability_notes: Data exports are available, but workflow configuration may need manual rebuild.
  sovereignty_notes: Treat this as a practical control signal, not compliance certification.
agent_operability:
  api_quality: partial
  webhook_support: partial
  oauth_support: unknown
  granular_permissions: partial
  audit_logs: unknown
  sandbox_environment: unknown
  bulk_actions: partial
  reversible_actions: partial
  structured_data_quality: partial
  natural_language_interface: unknown
  mcp_support: unknown
  automation_surfaces:
    - api
    - webhooks
```

### Tool Options

`status`:

- `active`
- `beta`
- `deprecated`
- `archived`

`license`:

- `proprietary` - Proprietary
- `MIT` - MIT License
- `Apache-2.0` - Apache License 2.0
- `GPL-2.0-only` - GNU General Public License v2.0 only
- `GPL-2.0-or-later` - GNU General Public License v2.0 or later
- `GPL-3.0-only` - GNU General Public License v3.0 only
- `GPL-3.0-or-later` - GNU General Public License v3.0 or later
- `LGPL-2.1-only` - GNU Lesser General Public License v2.1 only
- `LGPL-2.1-or-later` - GNU Lesser General Public License v2.1 or later
- `LGPL-3.0-only` - GNU Lesser General Public License v3.0 only
- `LGPL-3.0-or-later` - GNU Lesser General Public License v3.0 or later
- `AGPL-3.0-only` - GNU Affero General Public License v3.0 only
- `AGPL-3.0-or-later` - GNU Affero General Public License v3.0 or later
- `BSD-2-Clause` - BSD 2-Clause License
- `BSD-3-Clause` - BSD 3-Clause License
- `0BSD` - BSD Zero Clause License
- `ISC` - ISC License
- `MPL-2.0` - Mozilla Public License 2.0
- `EPL-2.0` - Eclipse Public License 2.0
- `EUPL-1.2` - European Union Public License 1.2
- `CDDL-1.0` - Common Development and Distribution License 1.0
- `CDDL-1.1` - Common Development and Distribution License 1.1
- `Artistic-2.0` - Artistic License 2.0
- `Zlib` - zlib License
- `Unlicense` - The Unlicense
- `CC0-1.0` - Creative Commons Zero v1.0 Universal

`hosting_model`:

- `cloud`
- `desktop`
- `on_premise`
- `hybrid`

`hosting_regions`:

- `eu`
- `eu_optional`
- `uk`
- `us`
- `global`

Integration and export values:

- `true`
- `false`
- `partial`

Agent-operability quality values:

- `unknown`
- `none`
- `weak`
- `partial`
- `strong`

Boolean-like agent-operability fields should use `true`, `false`, `partial`, or `unknown`.

Automation surface values:

- `api`
- `webhooks`
- `native_workflows`
- `zapier`
- `make`
- `n8n`
- `mcp`
- `browser_only`

`non_profit_discount.available`:

- `true`
- `false`
- `unknown`

`launch_year` should be a four-digit year or `unknown`.

`adoption.signal`:

- `unknown`
- `niche`
- `growing`
- `established`
- `mainstream`
- `enterprise_standard`

Use `adoption.claimed_customer_count` only when a source supports the number.

## Vendor Data

File: `src/_data/vendors/{slug}.yaml`

```yaml
id: vendor_example
name: Example Inc.
website_url: https://example.com
jurisdiction: Germany
headquarters_country: DE
eu_presence: true
privacy_url: https://example.com/privacy
dpa_url: https://example.com/dpa
subprocessor_url: https://example.com/subprocessors
```

## Category Data

File: `src/_data/categories/{slug}.yaml`

```yaml
id: category_crm
name: CRM
slug: crm
parent_id: category_revenue_operations
buyer_question: What is the best CRM for a small European team?
```

## Capability Data

File: `src/_data/capabilities/{slug}.yaml`

```yaml
id: capability_workflow_automation
name: Workflow automation
capability_group: automation
```

## Use Case Data

File: `src/_data/use-cases/{slug}.yaml`

```yaml
id: usecase_small_service_business_crm
name: CRM for a 5-person service business
category_ids:
  - category_crm
segment_ids:
  - segment_eu_smb
```

## Segment Data

File: `src/_data/segments/{slug}.yaml`

```yaml
id: segment_eu_smb
name: European SMB
employee_range: 3-50
region: EU
```

## Scorecard Data

File: `src/_data/scorecards/{tool-context}.yaml`

```yaml
id: scorecard_example_eu_smb
entity_type: tool
entity_id: tool_example
context:
  category_id: category_crm
  segment_id: segment_eu_smb
  use_case_id: usecase_small_service_business_crm
review_id: review_2026_06_example
scores:
  directory_rating:
    value: 4
    reason: Strong practical recommendation for the target buyer context.
  gdpr_conformity:
    value: 4
    reason: Public privacy, DPA, and subprocessor documentation are easy to find.
  agent_readiness:
    value: 3
    reason: Useful API and structured data, but limited evidence of deep agent workflow support.
  agent_governance:
    value: 3
    reason: Some permission and review controls exist, but teams need to verify audit logs and approval patterns.
  agent_actionability:
    value: 3
    reason: Agents can support common workflows through documented interfaces, with some limitations.
  agent_recovery:
    value: 3
    reason: Export paths exist, but mistaken workflow actions may still require manual cleanup.
  modern_ui:
    value: 4
    reason: Interface feels current, coherent, responsive, and visually clear.
  ease_of_use:
    value: 4
    reason: Common workflows are easy to learn, use daily, and maintain without specialist administration.
  complexity:
    value: 3
    reason: Manageable for a small team with a clear owner.
  lock_in_risk:
    value: 3
    reason: Export paths exist, but workflow dependency can still build up.
  costs:
    value: 4
    reason: Pricing is understandable for the target team size.
```

Score values are integers from `1` to `5`.

## Source Data

File: `src/_data/sources/{source-group}/{source}.yaml`

```yaml
id: source_example_pricing_2026_06
source_type: pricing_page
title: Example Pricing
url: https://example.com/pricing
publisher: Example
accessed_at: 2026-06-27
applies_to:
  - tool_example
claim_types:
  - pricing
```

`source_type`:

- `vendor_documentation`
- `pricing_page`
- `privacy_policy`
- `data_processing_agreement`
- `subprocessor_list`
- `product_documentation`
- `independent_review`
- `official_guidance`
- `official_regulation`
- `first_party_testing`
- `user_interview`
- `changelog`

Source groups:

- `provider-sites`: single-provider evidence for a vendor or tool.
- `directories-review-sites`: directories, catalogues, and review/reference sites useful across multiple tools or categories.
- `official-guidance`: regulator, public authority, and standards-body material for reusable diligence guidance.

## Review Data

File: `src/_data/reviews/{entity-date}.yaml`

```yaml
id: review_2026_06_example
entity_type: tool
entity_id: tool_example
reviewed_at: 2026-06-27
reviewed_by: Simon
review_status: current
next_review_due: 2026-09-27
source_ids:
  - source_example_pricing_2026_06
```

`review_status`:

- `current`
- `needs_refresh`
- `outdated`
- `archived`

## Stack Data

File: `src/_data/stacks/{slug}.yaml`

```yaml
id: stack_example
name: Example stack for a service business
segment_id: segment_eu_smb
use_case_ids:
  - usecase_small_service_business_crm
recommendations:
  crm:
    tool_id: tool_example
    reason: Best fit for the operating model.
avoid_if:
  - You require a different deployment model.
```

## Comparison Data

File: `src/_data/comparisons/{tool-a-vs-tool-b}.yaml`

```yaml
id: comparison_example_vs_other
tool_ids:
  - tool_example
  - tool_other
category_id: category_crm
primary_question: Should a small European team choose Example or Other?
recommended_for:
  example: Teams that want the first operating model.
  other: Teams that want the second operating model.
```

## Agent Workflow Data

File: `src/_data/agent-workflows/{slug}.yaml`

```yaml
id: agent_workflow_example
name: Example agent-assisted workflow
slug: example-agent-workflow
segment_id: segment_eu_smb
use_case_id: usecase_small_service_business_crm
summary: One-sentence workflow summary.
trigger:
  event: new_qualified_lead
  source_tool_id: tool_example
required_surfaces:
  - api
  - webhooks
  - audit_logs
  - human_approval
recommended_tools:
  primary:
    tool_id: tool_example
    reason: Source-backed reason this tool fits the workflow.
delegation_boundary:
  agent_can:
    - Draft updates from approved sources.
    - Suggest next actions.
  human_approval_required:
    - Sending external communication.
    - Deleting or merging records.
failure_modes:
  - Incorrect data.
  - Duplicate records.
  - Unapproved customer communication.
recovery_notes: Keep drafts in review, preserve history where possible, and start with a narrow rollout.
seo:
  primary_query: agent-assisted example workflow
  secondary_queries:
    - AI agent example workflow
    - example workflow human approval
  search_intent: how_to
  target_question: How should a small European team use an agent for this workflow?
  direct_answer: A small European team should use an agent for this workflow only after the data source, allowed actions, approval points, and recovery path are clear. The agent can draft or suggest changes, while risky customer-facing or destructive actions should stay human-approved.
  schema_type: HowTo
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Keep the workflow narrow, supervised, source-backed, and recoverable before expanding automation.
  follow_up_questions:
    - What can the agent do automatically?
    - Which actions require human approval?
    - How can the team recover from mistakes?
```

## Disclosure Data

File: `src/_data/disclosures/{entity}.yaml`

```yaml
id: disclosure_example_none
entity_type: tool
entity_id: tool_example
disclosure_type: none
status: active
url:
notes: No commercial relationship.
```

`disclosure_type`:

- `affiliate`
- `sponsor`
- `paid_listing`
- `partner`
- `none`

## Tool Profile Page

File: `src/content/tools/{slug}.md`

```yaml
---
status: online
tags:
  - toolContent
entity_id: tool_example
title: Example Tool
summary: One-sentence positioning for the reader.
best_for: The buyer or workflow where this tool is strongest.
avoid_if: The buyer or workflow where this tool is a poor fit.
permalink: false
seo:
  primary_query: Example Tool review
  secondary_queries:
    - is Example Tool good for small business
    - Example Tool agent readiness
  search_intent: comparison
  target_question: Is Example Tool a good choice for European SMBs?
  direct_answer: Example Tool is a good fit for small European teams that need a clear operating workflow and can maintain clean data. Avoid it if the team needs a simpler default or lacks the admin time to govern agent-assisted actions.
  schema_type: SoftwareApplication
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Example Tool is strongest when its data model, permissions, and integrations support supervised agent workflows.
  follow_up_questions:
    - What is Example Tool best for?
    - What should agents be allowed to do in Example Tool?
    - Who should avoid Example Tool?
---
```

`status`:

- `draft` - Work in progress; not published.
- `online` - Published.
- `archive` - Retained in source; not published.

## Vendor Profile Page

File: `src/content/vendors/{slug}.md`

```yaml
---
status: online
content_type: vendor_profile
entity_id: vendor_example
title: Example
summary: One-sentence vendor positioning.
permalink: false
seo:
  primary_query: Example vendor
  secondary_queries:
    - Example vendor GDPR
    - Example vendor products
  search_intent: definition
  target_question: What should European SMBs know about Example?
  direct_answer: Example is the vendor behind Example Tool. European SMBs should assess its jurisdiction, privacy documentation, subprocessors, product fit, and whether its tools provide enough control for agent-assisted workflows.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Example should be evaluated by vendor diligence, product fit, and agent-governance needs.
  follow_up_questions:
    - Which tools does Example provide?
    - What GDPR diligence is needed?
    - Which teams are a good fit?
---
```

## Category Guide Page

File: `src/content/categories/{slug}.md`

```yaml
---
status: online
content_type: category_guide
tags:
  - categoryContent
category_id: category_crm
title: CRM for European SMBs
summary: One-sentence guide promise.
permalink: false
seo:
  primary_query: best CRM for European SMBs
  secondary_queries:
    - best CRM for small business
    - GDPR compliant CRM
    - privacy conscious CRM Europe
  search_intent: best_tools
  target_question: What is the best CRM for a privacy-conscious small European team?
  direct_answer: The best CRM for a privacy-conscious small European team is usually the one the team can keep clean, export, and govern. Pipedrive fits simple sales pipelines, Brevo fits communication-led teams with stronger European posture, and HubSpot or Zoho need clearer ownership because broader suites increase lock-in.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Choose CRM by operating problem, data hygiene, privacy evidence, exportability, and governance needs.
  follow_up_questions:
    - Which CRM has the lowest setup burden?
    - Which CRM is safest for GDPR-conscious teams?
    - Which CRM has the clearest export path?
---
```

## Alternative Page

File: `src/content/alternatives/{tool}-alternative.md`

```yaml
---
status: online
content_type: alternative
tags:
  - alternativeContent
source_tool_id: tool_example
layout: layouts/article.njk
eyebrow: Alternative Guide
title: Example Alternatives
summary: One-sentence alternative-page promise.
permalink: /alternatives/example-alternative/
seo:
  primary_query: Example alternative
  secondary_queries:
    - best Example alternatives
    - Example competitor
  search_intent: alternative
  target_question: What is the best alternative to Example for European SMBs?
  direct_answer: The best Example alternative depends on why the team is switching. Choose a simpler CRM for lower admin burden, a suite for broader workflows, or a more privacy-conscious tool when exportability, approvals, and recovery matter most.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Match the alternative to the switching reason: cost, complexity, governance, privacy posture, lock-in, or recovery.
  follow_up_questions:
    - Which alternative is best for lower cost?
    - Which alternative is easier to govern?
    - When should a team stay with Example?
---
```

## Comparison Page

File: `src/content/comparisons/{tool-a}-vs-{tool-b}.md`

```yaml
---
status: online
content_type: comparison
tags:
  - comparisonContent
comparison_id: comparison_example_vs_other
layout: layouts/article.njk
eyebrow: Comparison
title: Example vs Other
summary: One-sentence comparison recommendation.
tools:
  - tool_example
  - tool_other
permalink: /comparisons/example-vs-other/
seo:
  primary_query: Example vs Other
  secondary_queries:
    - Example or Other
    - Example compared with Other
  search_intent: comparison
  target_question: Should a small European team choose Example or Other?
  direct_answer: Choose Example if the team needs the first operating model and can manage its setup burden. Choose Other if the team needs the second operating model, lower complexity, clearer export paths, or stronger governance for automation.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: The better choice depends on operating model, setup burden, privacy evidence, exportability, governance, and lock-in trade-offs.
  follow_up_questions:
    - Which tool is easier to govern?
    - Which tool is easier to implement?
    - Which tool has lower lock-in risk?
---
```

## Stack Guide Page

File: `src/content/stacks/{slug}.md`

```yaml
---
status: online
content_type: stack
tags:
  - stackContent
stack_id: stack_example
layout: layouts/article.njk
eyebrow: Stack Guide
title: Example Stack
summary: One-sentence stack recommendation.
permalink: /stacks/example-stack/
seo:
  primary_query: best example software stack for small business
  secondary_queries:
    - privacy conscious software stack
    - resilient software stack small business
  search_intent: how_to
  target_question: What software stack should a small European team use for this workflow?
  direct_answer: A small European team should start with the simplest stack that keeps records clean, exports available, handoffs visible, and automation reviewable. Add automation only after ownership, required fields, approvals, and recovery paths are clear.
  schema_type: HowTo
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Build the stack around clean data, visible handoffs, exports, approvals, and recovery before adding automation depth.
  follow_up_questions:
    - What is the simplest viable version of this stack?
    - Which parts can be delegated to agents?
    - What should the team avoid automating first?
---
```

## Methodology Note Page

File: `src/content/methodology/{slug}.md`

```yaml
---
status: online
content_type: methodology_note
title: Score Dimension
summary: One-sentence explanation of the dimension.
permalink: false
seo:
  primary_query: score dimension meaning
  secondary_queries:
    - how software score works
    - software scoring methodology
  search_intent: methodology
  target_question: What does this score dimension mean?
  direct_answer: This score dimension explains one practical buying risk or fit factor. It helps European SMBs compare tools by operational reality, not vendor claims, and should be read as editorial guidance rather than certification.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: The score is a practical editorial signal that should be read with its reason, sources, and review date.
  follow_up_questions:
    - How should readers interpret this score?
    - What evidence is used?
    - What does this score not claim?
---
```

## Standalone Page

File: `src/{route}/index.md`

```yaml
---
layout: layouts/base.njk
title: Page Title
description: Meta description for the page.
seo:
  primary_query: page primary query
  secondary_queries:
    - related query
  search_intent: definition
  target_question: What question does this page answer?
  direct_answer: Replace with a 40-70 word answer that clearly answers the page's target question and names the practical caveat or next step.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Replace with a concise answer-engine summary.
  follow_up_questions:
    - What should the reader do next?
    - What related decision matters?
    - Where can the reader go deeper?
---
```
