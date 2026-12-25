# Run 2026-12-25-password-managers-s1iv

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## 1Password for business (cloud)

Facts: agreed 36, not_applicable 2, unresolved 1. Quotes: found 201, not_found 2.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 66 | 0 | 0 |
| openai | 66 | 0 | 0 |
| mistral | 69 | 2 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `res.uptime_sla` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |

## Bitwarden for business (cloud)

Facts: agreed 33, unresolved 3, not_applicable 2, no_evidence 1. Quotes: found 173, not_found 4.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 52 | 0 | 0 |
| openai | 64 | 0 | 0 |
| mistral | 57 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 65% | 4/5 |
| Export & exit | 78% | 5/5 |
| Security & admin | 64% | 3/3 |
| Resilience | 100% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `res.breach_notification` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `ai.webhooks` | unresolved | claude: partial ✓; openai: yes ✓; mistral: no ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |

## Bitwarden (self-hosted)

Facts: not_applicable 18, agreed 21. Quotes: found 135, not_found 4.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 48 | 0 | 0 |
| openai | 45 | 0 | 0 |
| mistral | 42 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 80% | 2/2 |
| Security & admin | 64% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

## Dashlane for business (cloud)

Facts: agreed 31, unresolved 5, not_applicable 2, no_evidence 1. Quotes: fetch_failed 21, found 148, not_found 14.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 62 | 0 | 8 |
| openai | 41 | 0 | 7 |
| mistral | 45 | 14 | 6 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 56% | 4/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 2/3 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: yes ✓; openai: yes; mistral: yes |
| `exit.deletion_documented` | no_evidence | claude: yes; openai: partial; mistral: yes |
| `res.breach_notification` | unresolved | claude: yes ✓; openai: yes; mistral: yes |
| `ai.webhooks` | unresolved | claude: unknown; openai: yes ✓; mistral: no ✓ |
| `ai.scoped_access` | unresolved | claude: unknown; openai: yes; mistral: partial ✓ |
| `info.ultimate_parent` | unresolved | claude: none ✓; openai: unknown; mistral: Dashlane (US) ✓ |

## heylogin (cloud)

Facts: agreed 30, no_evidence 4, not_applicable 2, unresolved 3. Quotes: found 149, not_found 6.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 60 | 0 | 0 |
| openai | 45 | 2 | 0 |
| mistral | 44 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 57% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | – (hidden) | 0/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `ai.public_api` | unresolved | claude: no ✓; openai: unknown; mistral: no |
| `exit.api_read_access` | unresolved | claude: no ✓; openai: unknown; mistral: no |
| `ai.webhooks` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.official_mcp_server` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.scoped_access` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |

## NordPass for business (cloud)

Facts: agreed 28, unresolved 8, not_applicable 2, no_evidence 1. Quotes: found 143, not_found 32.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 51 | 0 | 0 |
| openai | 55 | 4 | 0 |
| mistral | 37 | 28 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 70% | 4/5 |
| Export & exit | 29% | 4/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `exit.export_on_all_plans` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `ai.webhooks` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `ai.official_mcp_server` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.scoped_access` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: yes ✓; mistral: partial ✓ |
| `cost.nonprofit_discount` | unresolved | claude: yes ✓; openai: yes; mistral: yes |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":1.99,"currency":"EUR","plan":"Teams"} ✓; openai: {"amount":1.99,"currency":"USD","plan":"Teams"} ✓; mistral: {"amount":1.99,"currency":"USD","plan":"Teams"} |
| `info.sso_plan_price` | unresolved | claude: {"amount":1.99,"currency":"EUR","plan":"Teams"} ✓; openai: {"amount":1.99,"currency":"USD","plan":"Teams"} ✓; mistral: {"amount":1.99,"currency":"USD","plan":"Teams"} |

## Passbolt (cloud)

Facts: agreed 34, no_evidence 2, not_applicable 2, unresolved 1. Quotes: found 212, not_found 6.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 69 | 0 | 0 |
| openai | 71 | 0 | 0 |
| mistral | 72 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 83% | 5/5 |
| Security & admin | 79% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `ai.webhooks` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `ai.official_mcp_server` | no_evidence | claude: unknown; openai: unknown; mistral: no |

## Passbolt (self-hosted)

Facts: not_applicable 18, agreed 20, no_evidence 1. Quotes: found 115, not_found 3.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 40 | 0 | 0 |
| openai | 35 | 0 | 0 |
| mistral | 40 | 3 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 1/1 |
| Export & exit | 100% | 2/2 |
| Security & admin | 79% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.webhooks` | no_evidence | claude: unknown; openai: unknown; mistral: no |

## Proton Pass for Business (cloud)

Facts: agreed 37, not_applicable 2. Quotes: found 202.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 54 | 0 | 0 |
| openai | 64 | 0 | 0 |
| mistral | 84 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 78% | 5/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 0% | 1/1 |
| Cost transparency | 50% | 1/1 |

## Vaultwarden (self-hosted)

Facts: not_applicable 18, agreed 20, no_evidence 1. Quotes: found 105, not_found 5.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 36 | 0 | 0 |
| openai | 36 | 0 | 0 |
| mistral | 33 | 5 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 1/1 |
| Export & exit | 100% | 2/2 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.hq_country` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
