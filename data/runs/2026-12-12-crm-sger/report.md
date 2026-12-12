# Run 2026-12-12-crm-sger

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## Attio (cloud)

Facts: agreed 36, not_applicable 2, no_evidence 1. Quotes: found 200.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 50 | 0 | 0 |
| openai | 64 | 0 | 0 |
| mistral | 86 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 61% | 5/5 |
| Security & admin | 50% | 2/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `sec.mfa_enforcement` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## Brevo CRM (cloud)

Facts: agreed 34, unresolved 3, not_applicable 2. Quotes: found 177, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 43 | 1 | 0 |
| openai | 69 | 1 | 0 |
| mistral | 65 | 5 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 50% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: no ✓; openai: unknown; mistral: partial ✓ |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":26.08,"currency":"EUR","plan":"Sales Essentials"} ✓; openai: unknown; mistral: {"amount":6.33,"currency":"EUR","plan":"Starter"} ✓ |
| `info.sso_plan_price` | unresolved | claude: unknown; openai: unknown; mistral: {"amount":449.08,"currency":"EUR","plan":"Professional"} ✓ |

## Capsule (cloud)

Facts: agreed 33, not_applicable 2, unresolved 4. Quotes: found 169, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 57 | 0 | 0 |
| openai | 62 | 2 | 0 |
| mistral | 50 | 5 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 58% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 80% | 2/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `sec.sso` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":18,"currency":"USD","plan":"Starter"} ✓; openai: {"amount":15,"currency":"EUR","plan":"Starter"} ✓; mistral: {"amount":14,"currency":"GBP","plan":"Starter"} |
| `info.sso_plan_price` | unresolved | claude: unknown; openai: unknown; mistral: {"amount":14,"currency":"GBP","plan":"Starter"} ✓ |

## EspoCRM (cloud)

Facts: agreed 32, no_evidence 2, not_applicable 2, unresolved 3. Quotes: found 168, not_found 17.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 52 | 1 | 0 |
| openai | 78 | 0 | 0 |
| mistral | 38 | 16 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 80% | 4/5 |
| Export & exit | 100% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 67% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `res.status_page` | no_evidence | claude: no; openai: unknown; mistral: no |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: yes ✓; mistral: partial ✓ |
| `cost.nonprofit_discount` | unresolved | claude: no; openai: unknown; mistral: no ✓ |
| `info.ultimate_parent` | unresolved | claude: unknown; openai: unknown; mistral: none ✓ |

## EspoCRM (self-hosted)

Facts: not_applicable 18, agreed 21. Quotes: found 112, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 38 | 1 | 0 |
| openai | 36 | 0 | 0 |
| mistral | 38 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 80% | 2/2 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

## folk (cloud)

Facts: agreed 30, unresolved 5, not_applicable 2, no_evidence 2. Quotes: found 139, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 48 | 1 | 0 |
| openai | 47 | 0 | 0 |
| mistral | 44 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 65% | 4/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 0% (hidden) | 1/3 |
| Resilience | 100% | 2/3 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.subprocessors_published` | unresolved | claude: yes ✓; openai: partial ✓; mistral: yes |
| `sec.mfa_enforcement` | unresolved | claude: no ✓; openai: unknown; mistral: unknown |
| `sec.audit_log` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `res.restore` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `dp.non_us_jurisdiction` | unresolved | claude: no ✓; openai: unknown; mistral: yes |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.ultimate_parent` | unresolved | claude: unknown; openai: unknown; mistral: none ✓ |

## HubSpot CRM (cloud)

Facts: agreed 37, not_applicable 2. Quotes: found 167, not_found 10.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 40 | 1 | 0 |
| openai | 68 | 3 | 0 |
| mistral | 59 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 92% | 5/5 |
| Export & exit | 61% | 5/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

## Odoo CRM (Odoo Online)

Facts: agreed 34, not_applicable 2, no_evidence 1, unresolved 2. Quotes: found 210, not_found 4.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 63 | 0 | 0 |
| openai | 78 | 4 | 0 |
| mistral | 69 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 89% | 5/5 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":19.9,"currency":"EUR","plan":"Standard"} ✓; openai: {"amount":35.2,"currency":"CAD","plan":"Standard"} ✓; mistral: {"amount":24.9,"currency":"EUR","plan":"Standard"} ✓ |
| `info.sso_plan_price` | unresolved | claude: {"amount":19.9,"currency":"EUR","plan":"Standard"} ✓; openai: unknown; mistral: {"amount":24.9,"currency":"EUR","plan":"Standard"} ✓ |

## Odoo CRM Community (self-hosted)

Facts: not_applicable 18, agreed 20, unresolved 1. Quotes: found 122.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 33 | 0 | 0 |
| openai | 51 | 0 | 0 |
| mistral | 38 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 100% | 2/2 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: partial ✓; mistral: no ✓ |

## Odoo CRM Enterprise (self-hosted on-premise)

Facts: not_applicable 18, agreed 21. Quotes: found 122, not_found 3.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 34 | 0 | 0 |
| openai | 39 | 1 | 0 |
| mistral | 49 | 2 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 0% | 1/1 |
| Export & exit | 80% | 2/2 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

## Pipedrive (cloud)

Facts: agreed 35, not_applicable 2, no_evidence 1, unresolved 1. Quotes: found 170, not_found 12.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 56 | 9 | 0 |
| openai | 60 | 0 | 0 |
| mistral | 54 | 3 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `cost.nonprofit_discount` | unresolved | claude: unknown; openai: no ✓; mistral: no |

## SuiteCRM (managed hosting by SalesAgility)

Facts: agreed 30, unresolved 5, no_evidence 2, not_applicable 2. Quotes: found 172, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 45 | 1 | 0 |
| openai | 59 | 0 | 0 |
| mistral | 68 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 56% | 3/5 |
| Export & exit | 94% | 5/5 |
| Security & admin | 64% | 3/3 |
| Resilience | 67% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.subprocessors_published` | unresolved | claude: no; openai: unknown; mistral: no ✓ |
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `res.status_page` | unresolved | claude: no; openai: unknown; mistral: no ✓ |
| `ai.webhooks` | unresolved | claude: unknown; openai: yes ✓; mistral: partial ✓ |
| `ai.official_mcp_server` | unresolved | claude: no; openai: unknown; mistral: no ✓ |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `cost.nonprofit_discount` | unresolved | claude: no; openai: unknown; mistral: no ✓ |

## SuiteCRM (self-hosted)

Facts: not_applicable 18, agreed 19, unresolved 2. Quotes: found 116, not_found 3.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 34 | 0 | 0 |
| openai | 44 | 0 | 0 |
| mistral | 38 | 3 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 1/1 |
| Export & exit | 100% | 2/2 |
| Security & admin | 64% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.official_mcp_server` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: partial ✓; mistral: unknown |

## Twenty (cloud)

Facts: agreed 35, not_applicable 2, no_evidence 1, unresolved 1. Quotes: found 197, not_found 8.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 61 | 0 | 0 |
| openai | 62 | 0 | 0 |
| mistral | 74 | 8 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 89% | 5/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `cost.nonprofit_discount` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |

## Twenty (self-hosted)

Facts: not_applicable 18, agreed 18, no_evidence 1, unresolved 2. Quotes: found 123, not_found 2.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 42 | 0 | 0 |
| openai | 40 | 0 | 0 |
| mistral | 41 | 2 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 80% | 2/2 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.hq_country` | unresolved | claude: FR ✓; openai: US ✓; mistral: US |
| `info.ultimate_parent` | unresolved | claude: none ✓; openai: unknown; mistral: none |
