# Frontmatter Templates

Use these templates as the starting point for data records and content pages. Values that point to other records should use stable IDs, not display names.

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

File: `src/_data/sources/{source}.yaml`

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
- `first_party_testing`
- `user_interview`
- `changelog`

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
---
```

## Standalone Page

File: `src/{route}/index.md`

```yaml
---
layout: layouts/base.njk
title: Page Title
description: Meta description for the page.
---
```
