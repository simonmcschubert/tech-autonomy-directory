# Tech Autonomy v2: decisions

Simon set the direction on 2026-12-06 and selected the tools and criteria on 2026-12-12.

## Positioning

| # | Topic | Decision |
|---|---|---|
| D1 | Purpose | Credibility now; later a source of clients for a service (option B) |
| D2 | Audience | Small organisations with 5–50 people (businesses and nonprofits) |
| D3 | Language and name | English only; keep "Tech Autonomy" and tech-autonomy.eu |
| D4 | Headline | "Software ratings researched and verified by AI", with a public audit trail and measured accuracy |
| D5 | Money | None in v2: no affiliate links, no sponsors |
| D6 | Time | Build v2 fast, then decide how to continue |

## Method

| # | Topic | Decision |
|---|---|---|
| D7 | Ratings | Six areas with a score each (data protection & jurisdiction, export & exit, security & admin, resilience, AI & automation access, cost transparency). No overall grade |
| D8 | Criteria | Simon selected [20 scored criteria and 19 filters](../../data/method/criteria.yaml) on 2026-12-12. Self-hosted price transparency covers public licence prices, including explicit zero prices. Hosting and staff costs are excluded. |
| D9 | Default weights | Equal across areas, with presets (privacy first, agent-ready, low budget) |
| D10 | Offerings | Split a tool into offerings only where answers differ (for example cloud vs self-hosted); plan tiers are handled inside criteria |
| D11 | Method changes | Criteria, values and weights change only with Simon's approval, with a version bump and changelog |

## AI verification

| # | Topic | Decision |
|---|---|---|
| D12 | Who checks | AI only. Simon does not check facts before publication |
| D13 | Agreement rule | Two vendors by default (Claude and GPT) must agree, each with a quote found on the cited page. When the latest Mistral Large is available, it also checks every fact and two of three decide |
| D14 | Runner | An agent skill (`verify-offerings`) that runs all models through T3 Code, behind a small runner contract so other runners can be added later |
| D15 | Proof | Every fact shows models, prompt version, archived page, quote and date. A public accuracy score measured against a one-time golden set of about 100 CRM facts confirmed by Simon, plus re-audits |
| D16 | Learning | The AI updates its prompts and rules itself when they pass regression cases built from past errors; method changes need Simon (D11) |
| D17 | Re-checks | When a source page changes, plus a full re-check every 6 months |
| D18 | Disputes | Public form or GitHub issue; the AI re-checks with the same rules and logs the outcome |
| D19 | v1 data | Research starts fresh without v1 values; v1 is compared with v2 afterwards |

## Scope and launch

| # | Topic | Decision |
|---|---|---|
| D20 | Categories | Simon selected tools in 14 categories on 2026-12-12. Web analytics, uptime monitoring and backup have no selections and are outside the current scope. |
| D21 | Tools | [Simon’s selections](../../data/categories.yaml) include 10 CRM tools for the pilot. Keep selections in each relevant category. Only create listings in `data/tools/` once the product and hosting options are defined. For the 2026-12-25 round the agent chose products and hosting options for all selected tools; Simon may change the listing later. A tool that fits several categories is researched once and shown in each (`also_in`). |
| D22 | Launch | CRM pilot plus method, accuracy page, finder and MCP server. On 2026-12-25 Simon asked for all remaining categories to be researched and rated in one round |
| D23 | Licences | Data under CC BY 4.0; pipeline open source; the repository is public (made public 2026-12-06 after a history check) |
| D24 | Crawlers | Allow search engines and AI answer bots; keep blocking AI training crawlers |
| D25 | Grants | NLnet Restack: not applying. Its GenAI policy 2.0 (2026-10-20) bars AI-produced artefacts and Restack excludes AI-related projects |

## Status (2026-12-25)

- The v2 implementation includes [method 2.0.0](../../data/method/method.yaml), the research pipeline, `verify-offerings` skill, site, JSON/CSV API, MCP server at `/mcp` and redirects from v1 URLs.
- The pilot separates 10 vendor clouds from 5 self-hosted offerings across 10 CRMs. Odoo Online and the self-hosted Community and Enterprise editions have separate records because deployment and licence terms affect the answers. EspoCRM, SuiteCRM and Twenty each have cloud and self-hosted records.
- Smoke test with HubSpot CRM (cloud), Claude + GPT + Mistral: 36 of 38 applicable facts agreed, 2 unresolved. It led to prompt `research-2` and quote checker fixes (`data/learning/changelog.yaml`).
- The [CRM pilot](../../data/runs/2026-12-12-crm-sger/report.md) used `research-2` and all three vendors. They agreed with verified quotes on 435 of 475 applicable facts. Another 29 remained unresolved and 11 lacked qualifying evidence. Of the 90 area scores, 89 reached the 60% coverage threshold. Agreement measures consistency between the vendors. Accuracy against a human reference set is still unknown.
- The other 13 categories were rated on 2026-12-25 with `research-2` and all three vendors: 92 offerings, 2,874 of 3,132 applicable facts agreed. Reports are in `data/runs/2026-12-25-*/report.md`. Most open questions concern whether API actions are audited, the price of the cheapest plan with SSO, and AI training on customer data.
- Areas with less than 60% known criteria show no score: 14 of 642 area scores.
- The criteria were written for office software and fit two categories less well. Cloud hosting and AI agent platforms bill by usage, so the per-user price questions often end in "none".
- In the AI categories the vendors also research their own products and those of competitors. The two-vendor rule and the quote check apply there too.

## Open work

- Golden set for CRM (D15), then the regression runner and automatic prompt updates (D16).
- Source-change re-checks (D17). Dispute channel: issue template exists (D18); the re-check flow is not automated.
- Deployment: needs a Cloudflare API token with Workers edit rights; then turn off Cloudflare's managed robots.txt.
