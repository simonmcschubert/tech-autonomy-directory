# Tech Autonomy

Software ratings for small European organisations (5–50 people), researched and verified by AI.

Public site: https://tech-autonomy.eu

Tech Autonomy rates business tools in six areas: data protection & jurisdiction, export & exit, security & admin, resilience, AI & automation access, and cost transparency. Each area score is computed from checkable criteria. There is no overall grade; readers weight the areas themselves in the finder.

Method 2.0.0 has 20 scored criteria and 19 additional filters. Only the scored criteria affect coverage and fit. Self-hosted cost transparency measures public licence prices, including explicitly free licences. Hosting and staff costs are excluded.

The directory rates 93 tools with 107 offerings (cloud or self-hosted) in [14 categories](data/categories.yaml). [CRM](data/runs/2026-12-12-crm-sger/report.md) came first on 2026-12-12; the other 13 categories followed on 2026-12-25. Each run has a report in `data/runs/`.

Claude and GPT research each offering independently, joined by Mistral Large when available. At least two vendors must agree, each with a quote found on its source page. Everything else stays unknown. The quote check verifies the wording. The interpretation can still be wrong. Each agreed fact includes evidence and links to the Internet Archive when available.

## Repository

| Path | Content |
|---|---|
| `data/method/` | The method: areas, criteria, values, weights, presets, agreement rules |
| `data/categories.yaml`, `data/tools/` | Categories, tools and their offerings (picked by Simon) |
| `data/facts/` | Published facts per offering, written only by `scripts/v2/finalize-run.js` |
| `data/runs/` | Full audit trail of every research run: briefs, raw answers, quote checks, report |
| `data/learning/` | Prompt and checker changelog, regression case format |
| `prompts/` | Versioned research briefs |
| `lib/v2/` | Scoring, agreement rules and quote checker |
| `scripts/v2/` | Run preparation, finalization, archiving, validation |
| `.agents/skills/verify-offerings/` | Agent skill that runs a research round through T3 Code |
| `src/` | Eleventy site (publishing layer over `data/`) |
| `worker/` | Cloudflare Worker: MCP server at `/mcp`, static assets for the rest |
| `docs/v2/decisions.md` | Product and method decisions |
| `archive/v1/` | The v1 editorial directory, kept for reference and redirects |

## Data and API

Data is licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); the code is open source.

- `/api/v2/offerings.json`, `/api/v2/offerings/<id>.json`, `/api/v2/method.json`, `/api/v2/offerings.csv`
- MCP server (read-only, streamable HTTP): `https://tech-autonomy.eu/mcp`

## Development

Requires Node.js 22+ and pnpm 10.34.4 (via Corepack).

```sh
pnpm install --frozen-lockfile
pnpm dev                 # local site
pnpm check               # validate data, build, test, check links
pnpm v2:score            # print area scores from data/facts
pnpm exec wrangler dev   # site plus MCP server locally (after pnpm build)
```

The [verification skill](.agents/skills/verify-offerings/SKILL.md) runs the research. The published copies of the briefs use repository-relative output paths. The original answers and the subsequent quote checks are stored separately. See [deployment](docs/deployment.md) for the Worker setup.
