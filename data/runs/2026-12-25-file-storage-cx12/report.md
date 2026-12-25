# Run 2026-12-25-file-storage-cx12

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## Dropbox for teams (cloud)

Facts: agreed 35, not_applicable 2, unresolved 2. Quotes: found 166, not_found 16.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 45 | 11 | 0 |
| openai | 64 | 1 | 0 |
| mistral | 57 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 88% | 5/5 |
| Export & exit | 61% | 5/5 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `res.uptime_sla` | unresolved | claude: no; openai: no ✓; mistral: partial ✓ |
| `cost.free_option` | unresolved | claude: partial ✓; openai: yes ✓; mistral: no ✓ |

## Google Drive in Google Workspace (cloud)

Facts: agreed 35, not_applicable 2, no_evidence 1, unresolved 1. Quotes: found 182, not_found 22.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 64 | 6 | 0 |
| openai | 61 | 6 | 0 |
| mistral | 57 | 10 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 88% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `ai.webhooks` | no_evidence | claude: yes; openai: yes; mistral: yes |
| `info.sso_plan_price` | unresolved | claude: {"amount":6.8,"currency":"EUR","plan":"Business Starter"} ✓; openai: {"amount":0,"currency":"EUR","plan":"Essentials Starter"} ✓; mistral: {"amount":6.8,"currency":"EUR","plan":"Business Starter"} |

## Infomaniak kDrive (cloud)

Facts: agreed 33, unresolved 2, not_applicable 2, no_evidence 2. Quotes: found 167, not_found 12, fetch_failed 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 57 | 0 | 0 |
| openai | 58 | 4 | 1 |
| mistral | 52 | 8 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.subprocessors_published` | unresolved | claude: partial ✓; openai: unknown; mistral: yes ✓ |
| `ai.webhooks` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `cost.nonprofit_discount` | unresolved | claude: yes ✓; openai: unknown; mistral: no ✓ |

## Microsoft OneDrive for Business + SharePoint Online (cloud)

Facts: agreed 35, not_applicable 2, unresolved 2. Quotes: found 174, not_found 21, fetch_failed 2.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 62 | 2 | 0 |
| openai | 75 | 5 | 2 |
| mistral | 37 | 14 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 88% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.data_regions` | unresolved | claude: ["EU","UK","CH","US","CA","AU","JP","IN","BR","QA","ZA","KR","AE"] ✓; openai: ["EU","UK","CH","US","CA","AU","JP","IN","SG","BR","AE","CL","HK","ID","IL","KR","MX","MY","NZ","QA","TW","ZA"] ✓; mistral: ["EU","UK","CH","US","CA","BR","CL","AU","NZ","JP","KR","IN","ID","IL","MY","MX","QA","ZA","TW","AE"] ✓ |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":4.67,"currency":"EUR","plan":"Microsoft 365 Business Basic EEA (no Teams)"} ✓; openai: {"amount":2.16,"currency":"EUR","plan":"Microsoft 365 F1 EEA (no Teams)"} ✓; mistral: {"amount":4.67,"currency":"EUR","plan":"Microsoft 365 Business Basic EWR (ohne Teams)"} |

## ownCloud.online (cloud)

Facts: agreed 32, unresolved 4, not_applicable 2, no_evidence 1. Quotes: found 183, not_found 7.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 59 | 0 | 0 |
| openai | 55 | 0 | 0 |
| mistral | 69 | 7 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 85% | 4/5 |
| Export & exit | 78% | 5/5 |
| Security & admin | 100% | 2/3 |
| Resilience | 100% (hidden) | 1/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `sec.sso` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `res.status_page` | unresolved | claude: partial ✓; openai: unknown; mistral: yes |
| `res.breach_notification` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.sso_plan_price` | unresolved | claude: unknown; openai: unknown; mistral: {"amount":15,"currency":"EUR","plan":"Single"} ✓ |

## ownCloud Infinite Scale (self-hosted)

Facts: not_applicable 18, unresolved 2, agreed 19. Quotes: found 109, not_found 9.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 42 | 0 | 0 |
| openai | 41 | 0 | 0 |
| mistral | 26 | 9 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | – (hidden) | 0/1 |
| Export & exit | 70% | 2/2 |
| Security & admin | 64% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.telemetry_opt_in` | unresolved | claude: yes ✓; openai: unknown; mistral: yes |
| `ai.webhooks` | unresolved | claude: partial ✓; openai: yes ✓; mistral: no ✓ |

## pCloud Business (cloud)

Facts: agreed 31, not_applicable 2, unresolved 5, no_evidence 1. Quotes: found 138, not_found 9.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 40 | 0 | 0 |
| openai | 44 | 0 | 0 |
| mistral | 54 | 9 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 70% | 2/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `sec.sso` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `sec.vulnerability_disclosure` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `cost.nonprofit_discount` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `info.ultimate_parent` | unresolved | claude: unknown; openai: unknown; mistral: none ✓ |
| `info.sso_plan_price` | unresolved | claude: unknown; openai: unknown; mistral: none ✓ |

## Proton Drive for Business (cloud)

Facts: agreed 32, not_applicable 2, unresolved 4, no_evidence 1. Quotes: found 183, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 63 | 0 | 0 |
| openai | 54 | 0 | 0 |
| mistral | 66 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 56% | 5/5 |
| Security & admin | 86% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 0% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.api_read_access` | unresolved | claude: no ✓; openai: partial ✓; mistral: yes ✓ |
| `ai.scoped_access` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.licence` | unresolved | claude: GPL-3.0-or-later ✓; openai: proprietary ✓; mistral: GPL-3.0-only ✓ |
| `info.sso_plan_price` | unresolved | claude: {"amount":19.99,"currency":"USD","plan":"Workspace Premium"} ✓; openai: unknown; mistral: {"amount":12.99,"currency":"EUR","plan":"Workspace Standard"} ✓ |

## SeafilePlus Cloud (cloud)

Facts: no_evidence 4, agreed 27, not_applicable 2, unresolved 6. Quotes: found 122, not_found 4.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 41 | 0 | 0 |
| openai | 34 | 0 | 0 |
| mistral | 47 | 4 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 57% | 3/5 |
| Export & exit | 72% | 5/5 |
| Security & admin | 75% | 2/3 |
| Resilience | 83% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.dpa_published` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `sec.mfa_enforcement` | unresolved | claude: yes ✓; openai: unknown; mistral: partial ✓ |
| `res.breach_notification` | unresolved | claude: no ✓; openai: unknown; mistral: no |
| `sec.certification` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `res.uptime_sla` | no_evidence | claude: unknown; openai: unknown; mistral: no |
| `ai.webhooks` | unresolved | claude: partial ✓; openai: unknown; mistral: no ✓ |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `cost.monthly_billing` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `info.data_regions` | unresolved | claude: unknown; openai: unknown; mistral: ["EU"] ✓ |

## Seafile (self-hosted)

Facts: not_applicable 18, unresolved 1, agreed 20. Quotes: found 115, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 45 | 0 | 0 |
| openai | 40 | 0 | 0 |
| mistral | 30 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | – (hidden) | 0/1 |
| Export & exit | 50% | 2/2 |
| Security & admin | 100% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.telemetry_opt_in` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
