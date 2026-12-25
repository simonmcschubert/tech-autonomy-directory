# Run 2026-12-25-email-marketing-8zho

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## ActiveCampaign (cloud)

Facts: agreed 35, not_applicable 2, unresolved 2. Quotes: found 191, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 65 | 0 | 0 |
| openai | 67 | 0 | 0 |
| mistral | 59 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 29% | 4/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.export_on_all_plans` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `info.sso_plan_price` | unresolved | claude: {"amount":29,"currency":"EUR","plan":"Enterprise"} ✓; openai: {"amount":29,"currency":"USD","plan":"Enterprise"} ✓; mistral: {"amount":145,"currency":"EUR","plan":"Enterprise"} ✓ |

## Brevo Marketing Platform (cloud)

Facts: agreed 36, not_applicable 2, unresolved 1. Quotes: found 181, not_found 4, fetch_failed 2.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 60 | 0 | 0 |
| openai | 60 | 1 | 2 |
| mistral | 61 | 3 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 83% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 50% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.sso_plan_price` | unresolved | claude: {"amount":77.31,"currency":"USD","plan":"Professional + SAML SSO add-on"} ✓; openai: unknown; mistral: {"amount":44.91,"currency":"EUR","plan":"Professional"} ✓ |

## Ghost(Pro) (cloud)

Facts: agreed 33, no_evidence 2, not_applicable 2, unresolved 2. Quotes: found 157, not_found 15.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 59 | 0 | 0 |
| openai | 57 | 0 | 0 |
| mistral | 41 | 15 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 70% | 4/5 |
| Export & exit | 100% | 5/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 50% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `sec.certification` | unresolved | claude: unknown; openai: partial ✓; mistral: no |
| `res.uptime_sla` | unresolved | claude: partial ✓; openai: yes ✓; mistral: partial |
| `info.sso_plan_price` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## Ghost (self-hosted)

Facts: not_applicable 18, agreed 21. Quotes: found 114.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 41 | 0 | 0 |
| openai | 41 | 0 | 0 |
| mistral | 32 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 1/1 |
| Export & exit | 100% | 2/2 |
| Security & admin | 57% | 3/3 |
| Resilience | 100% | 2/2 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

## HubSpot Marketing Hub (cloud)

Facts: agreed 35, not_applicable 2, unresolved 2. Quotes: found 186, not_found 21.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 56 | 0 | 0 |
| openai | 78 | 2 | 0 |
| mistral | 52 | 19 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 92% | 5/5 |
| Export & exit | 67% | 5/5 |
| Security & admin | 71% | 3/3 |
| Resilience | 100% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `info.cheapest_paid_price` | unresolved | claude: {"amount":20,"currency":"EUR","plan":"Starter"} ✓; openai: {"amount":7,"currency":"EUR","plan":"Marketing Hub Starter"} ✓; mistral: {"amount":7,"currency":"USD","plan":"Marketing Hub Starter"} |
| `info.sso_plan_price` | unresolved | claude: {"amount":90,"currency":"EUR","plan":"Professional"} ✓; openai: {"amount":264,"currency":"EUR","plan":"Marketing Hub Professional"} ✓; mistral: {"amount":45,"currency":"USD","plan":"Marketing Hub Professional"} ✓ |

## Kit (cloud)

Facts: agreed 32, not_applicable 2, unresolved 5. Quotes: found 159, not_found 1.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 55 | 0 | 0 |
| openai | 50 | 0 | 0 |
| mistral | 54 | 1 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 58% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 50% (hidden) | 1/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `sec.sso` | unresolved | claude: no ✓; openai: unknown; mistral: no |
| `sec.audit_log` | unresolved | claude: no ✓; openai: unknown; mistral: unknown |
| `ai.api_actions_audited` | unresolved | claude: no ✓; openai: unknown; mistral: unknown |
| `cost.nonprofit_discount` | unresolved | claude: unknown; openai: yes ✓; mistral: no |
| `info.sso_plan_price` | unresolved | claude: none ✓; openai: unknown; mistral: none |

## Mailchimp (cloud)

Facts: agreed 29, unresolved 8, not_applicable 2. Quotes: found 142, not_found 33.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 64 | 0 | 0 |
| openai | 57 | 0 | 0 |
| mistral | 21 | 33 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 50% | 4/5 |
| Export & exit | 42% | 4/5 |
| Security & admin | 80% | 2/3 |
| Resilience | 100% | 2/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: partial ✓; openai: unknown; mistral: partial |
| `exit.full_export` | unresolved | claude: yes ✓; openai: partial ✓; mistral: yes |
| `sec.audit_log` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `res.restore` | unresolved | claude: partial ✓; openai: yes ✓; mistral: partial |
| `sec.certification` | unresolved | claude: yes ✓; openai: unknown; mistral: yes |
| `ai.api_actions_audited` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `info.cheapest_paid_price` | unresolved | claude: {"amount":12.17,"currency":"EUR","plan":"Essentials"} ✓; openai: unknown; mistral: {"amount":13,"currency":"USD","plan":"Essentials"} |
| `info.sso_plan_price` | unresolved | claude: {"amount":327.78,"currency":"EUR","plan":"Premium"} ✓; openai: unknown; mistral: {"amount":350,"currency":"USD","plan":"Premium"} ✓ |

## MailerLite (cloud)

Facts: agreed 31, unresolved 4, not_applicable 2, no_evidence 2. Quotes: found 145, fetch_failed 39, not_found 11.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 52 | 0 | 39 |
| openai | 46 | 1 | 0 |
| mistral | 47 | 10 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 4/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 100% (hidden) | 1/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `dp.no_ai_training_on_customer_data` | unresolved | claude: partial ✓; openai: unknown; mistral: yes ✓ |
| `sec.sso` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `sec.audit_log` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `ai.api_actions_audited` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |
| `info.hq_country` | unresolved | claude: unknown; openai: unknown; mistral: LT ✓ |
| `info.sso_plan_price` | no_evidence | claude: unknown; openai: unknown; mistral: none |
