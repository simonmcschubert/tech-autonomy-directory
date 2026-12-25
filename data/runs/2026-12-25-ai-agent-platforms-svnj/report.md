# Run 2026-12-25-ai-agent-platforms-svnj

Method 2.0.0, prompt research-2, vendors: claude, openai, mistral.

## Claude Platform (cloud)

Facts: agreed 34, not_applicable 2, unresolved 3. Quotes: found 179, not_found 6.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 61 | 0 | 0 |
| openai | 57 | 1 | 0 |
| mistral | 61 | 5 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 75% | 5/5 |
| Export & exit | 43% | 4/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.export_on_all_plans` | unresolved | claude: yes ✓; openai: unknown; mistral: yes |
| `res.uptime_sla` | unresolved | claude: partial ✓; openai: unknown; mistral: no ✓ |
| `ai.official_mcp_server` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |

## Microsoft Copilot Studio (cloud)

Facts: agreed 37, not_applicable 2. Quotes: found 221, not_found 12.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 73 | 4 | 0 |
| openai | 82 | 2 | 0 |
| mistral | 66 | 6 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 100% | 5/5 |
| Export & exit | 50% | 5/5 |
| Security & admin | 100% | 3/3 |
| Resilience | 88% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 100% | 1/1 |

## Mistral Studio (cloud)

Facts: agreed 34, not_applicable 2, unresolved 2, no_evidence 1. Quotes: found 190, not_found 5.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 58 | 0 | 0 |
| openai | 64 | 0 | 0 |
| mistral | 68 | 5 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 92% | 5/5 |
| Export & exit | 43% | 4/5 |
| Security & admin | 50% | 3/3 |
| Resilience | 75% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.export_on_all_plans` | unresolved | claude: unknown; openai: unknown; mistral: partial ✓ |
| `cost.nonprofit_discount` | unresolved | claude: unknown; openai: unknown; mistral: no ✓ |
| `info.sso_plan_price` | no_evidence | claude: unknown; openai: unknown; mistral: unknown |

## OpenAI API Platform (cloud)

Facts: agreed 33, not_applicable 2, unresolved 4. Quotes: found 190.

| Vendor | Quotes found | Missing | Fetch failed |
|---|---:|---:|---:|
| claude | 69 | 0 | 0 |
| openai | 62 | 0 | 0 |
| mistral | 59 | 0 | 0 |

| Area | Score | Coverage |
|---|---|---|
| Data protection & jurisdiction | 88% | 5/5 |
| Export & exit | 36% | 4/5 |
| Security & admin | 64% | 3/3 |
| Resilience | 50% | 3/3 |
| AI & automation access | 100% | 1/1 |
| Cost transparency | 50% | 1/1 |

| Field | Status | Answers (✓ = quote found) |
|---|---|---|
| `exit.export_on_all_plans` | unresolved | claude: unknown; openai: unknown; mistral: yes ✓ |
| `cost.free_option` | unresolved | claude: no ✓; openai: unknown; mistral: yes ✓ |
| `info.data_regions` | unresolved | claude: ["EU","US","UK","JP","CA","KR","SG","AU","IN","AE"] ✓; openai: ["US","EU","CH","AU","CA","JP","IN","SG","KR","UK","AE"] ✓; mistral: ["US","EU","CH"] ✓ |
| `info.sso_plan_price` | unresolved | claude: unknown; openai: none ✓; mistral: unknown |
