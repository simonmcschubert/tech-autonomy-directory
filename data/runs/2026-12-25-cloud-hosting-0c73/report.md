# Run 2026-12-25-cloud-hosting-0c73

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## Amazon Web Services (cloud)

Facts: agreed 36, not_applicable 2, unresolved 1. Quotes: found 178, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 60 | 0 | 0 |
| openai | 57 | 0 | 0 |
| mistral | 61 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 92% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.data_regions` | unresolved | claude: ["EU","UK","CH","US","CA","AU","JP","IN","SG","BR","ZA","HK","ID","MY","NZ","KR","TW","TH","IL","MX","BH","AE"] ✓; openai: ["EU","UK","CH","US","CA","AU","JP","IN","SG","BR","ZA","HK","ID","MY","NZ","KR","TW","TH","IL","MX","BH","AE","CL"] ✓; mistral: ["EU","UK","CH","US","CA","AU","JP","IN","SG","BR","HK","TW","KR","ID","MY","TH","ZA","IL","AE","BH","MX","CL","CN"] ✓ |

## Cloudflare (cloud)

Facts: agreed 35, unresolved 2, not_applicable 2. Quotes: found 206, not_found 1, fetch_failed 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 78 | 0 | 0 |
| openai | 70 | 0 | 0 |
| mistral | 58 | 1 | 1 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 65% | 4/5 |
| Export & exit | 78% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: partial ✓; openai: unknown; mistral: yes ✓ |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":5,"currency":"USD","plan":"Workers Paid"} ✓; openai: none ✓; mistral: {"amount":20,"currency":"USD","plan":"Pro"} ✓ |

## Contabo Cloud VPS (cloud)

Facts: agreed 33, unresolved 3, not_applicable 2, no_evidence 1. Quotes: found 148, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 54 | 0 | 0 |
| openai | 42 | 0 | 0 |
| mistral | 52 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 3/5 |
| Export & exit | 44% | 5/5 |
| Security & admin | 57% | 3/3 |
| Resilience | 83% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.subprocessors_published` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `res.breach_notification` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":6.08,"currency":"EUR","plan":"Cloud VPS 4"} ✓; openai: none ✓; mistral: {"amount":5.76,"currency":"EUR","plan":"Cloud VPS 4"} ✓ |

## Google Cloud (cloud)

Facts: agreed 37, not_applicable 2. Quotes: found 200, not_found 5.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 69 | 3 | 0 |
| openai | 72 | 0 | 0 |
| mistral | 59 | 2 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 72% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

## Hetzner Cloud (cloud)

Facts: agreed 34, unresolved 3, not_applicable 2. Quotes: found 154, not_found 6.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 63 | 0 | 0 |
| openai | 42 | 5 | 0 |
| mistral | 49 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 36% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `info.ultimate_parent` | unresolved | claude: none ✓; openai: ENSoXX Holding (DE); mistral: ENSoXX Holding (DE) ✓ |
| `info.sso_plan_price` | unresolved | claude: none ✓; openai: unknown; mistral: none |

## Infomaniak Public Cloud (cloud)

Facts: agreed 32, not_applicable 2, unresolved 4, no_evidence 1. Quotes: found 176, fetch_failed 3, not_found 10.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 55 | 0 | 0 |
| openai | 57 | 1 | 3 |
| mistral | 64 | 9 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 92% | 5/5 |
| Export & exit | 100% | 3/5 |
| Security & admin | 80% | 2/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.open_source_licence` | unresolved | claude: partial ✓; openai: yes ✓; mistral: no ✓ |
| `exit.self_host_option` | unresolved | claude: partial ✓; openai: unknown; mistral: no ✓ |
| `sec.sso` | unresolved | claude: partial ✓; openai: unknown; mistral: yes ✓ |
| `ai.official_mcp_server` | unresolved | claude: no ✓; openai: unknown; mistral: yes |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## IONOS Cloud (cloud)

Facts: agreed 34, not_applicable 2, unresolved 3. Quotes: found 149, not_found 15.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 58 | 1 | 0 |
| openai | 54 | 4 | 0 |
| mistral | 37 | 10 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.api_read_access` | unresolved | claude: yes ✓; openai: partial ✓; mistral: yes |
| `ai.webhooks` | unresolved | claude: no ✓; openai: partial ✓; mistral: no |
| `cost.nonprofit_discount` | unresolved | claude: no ✓; openai: unknown; mistral: no |

## netcup VPS (cloud)

Facts: agreed 32, unresolved 4, not_applicable 2, no_evidence 1. Quotes: found 161, not_found 11.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 59 | 0 | 0 |
| openai | 54 | 0 | 0 |
| mistral | 48 | 11 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 3/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 36% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.subprocessors_published` | unresolved | claude: partial ✓; openai: unknown; mistral: yes |
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `sec.role_permissions` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `sec.vulnerability_disclosure` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## STACKIT (cloud)

Facts: agreed 36, not_applicable 2, unresolved 1. Quotes: found 169, not_found 6.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 61 | 0 | 0 |
| openai | 65 | 0 | 0 |
| mistral | 43 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 72% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.webhooks` | unresolved | claude: partial ✓; openai: yes ✓; mistral: partial |
