# Run 2026-12-25-automation-9e1v

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## Make (cloud)

Facts: agreed 32, not_applicable 2, unresolved 4, no_evidence 1. Quotes: found 186, not_found 17.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 64 | 2 | 0 |
| openai | 59 | 3 | 0 |
| mistral | 63 | 12 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 50% | 4/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.self_host_option` | unresolved | claude: partial ✓; openai: unknown; mistral: no ✓ |
| `dp.non_us_jurisdiction` | unresolved | claude: unknown; openai: no ✓; mistral: yes ✓ |
| `info.hq_country` | unresolved | claude: DE ✓; openai: unknown; mistral: DE |
| `info.ultimate_parent` | unresolved | claude: none ✓; openai: none; mistral: Celonis (DE) ✓ |
| `info.sso_plan_price` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## n8n (cloud)

Facts: agreed 34, not_applicable 2, unresolved 2, no_evidence 1. Quotes: found 180, not_found 4.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 64 | 0 | 0 |
| openai | 57 | 0 | 0 |
| mistral | 59 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 72% | 5/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.ultimate_parent` | unresolved | claude: none ✓; openai: unknown; mistral: none |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":20,"currency":"EUR","plan":"Starter"} ✓; openai: none ✓; mistral: {"amount": 20, "currency": "EUR", "plan": "Starter"} ✓ |
| `info.sso_plan_price` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## n8n (self-hosted)

Facts: not_applicable 18, agreed 21. Quotes: found 119, not_found 8.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 45 | 1 | 0 |
| openai | 36 | 1 | 0 |
| mistral | 38 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 80% | 2/2 |
| Security & admin | 64% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

## Zapier (cloud)

Facts: agreed 36, not_applicable 2, unresolved 1. Quotes: found 173, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 63 | 0 | 0 |
| openai | 61 | 0 | 0 |
| mistral | 49 | 7 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
