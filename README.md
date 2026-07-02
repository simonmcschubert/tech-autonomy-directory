# Tech Autonomy Directory

Tech Autonomy Directory is a static, data-driven software stack decision toolbox for European SMBs.

Public site: `https://tech-autonomy.eu`

The project helps founders, operators, RevOps owners, digital operations leads, and small-team IT generalists choose software with enough practical control over data, vendors, automation, recovery, and maintenance burden. It is built for teams that care about GDPR diligence, vendor dependency, exportability, and AI/agent governance, but still need pragmatic software that works.

## What This Project Is

This repository contains the source for an Eleventy website that combines:

- A structured software directory of tools, vendors, categories, scorecards, source records, and reviews.
- Editorial pages that turn the dataset into practical decisions: tool profiles, vendor profiles, category guides, comparisons, alternatives, stack guides, methodology notes, and agent workflow guides.
- A sovereignty-aware scoring and content model focused on European SMB buying questions.
- Static, crawlable, answer-first pages optimized for both SEO and Answer Engine Optimization.

The durable asset is the data in `src/_data/`. The website and editorial content are the publishing layer around that data.

## What It Is Not

This is not a generic software directory, a simple European alternatives list, an open-source ideology site, a legal compliance certification service, a review farm, or a generic AI tools directory.

Mainstream SaaS, European vendors, open-source tools, and self-hostable systems can all be included when their trade-offs are explainable. Recommendations should be opinionated, sourced, and clear about who should choose or avoid a tool.

## Decision Lens

The directory evaluates software by the issues that matter to small European teams:

- Vendor jurisdiction and European operating fit
- GDPR diligence signals, privacy documentation, DPAs, and subprocessors
- Hosting, data residency, self-hosting, and deployment options
- Export, migration, backup, and recovery paths
- Lock-in risk and workflow portability
- Implementation complexity and maintenance burden
- Admin controls, auditability, and permissions
- API, automation, and AI-agent readiness
- Human approval, rollback, and recovery needs for delegated workflows
- Cost fit for small teams

The goal is not to find the most sovereign tool in the abstract. The goal is to explain what is sovereign enough for a concrete SMB use case.

## Public Site Surfaces

The site is organized around these publishable surfaces:

- `/tools/{tool}/` - tool profiles with scores, evidence, fit, and avoid-if guidance
- `/vendors/{vendor}/` - vendor profiles and jurisdiction context
- `/categories/{category}/` - category guides and shortlist recommendations
- `/comparisons/{tool-a}-vs-{tool-b}/` - structured tool comparisons
- `/alternatives/{tool}-alternative/` - switching and replacement guidance
- `/stacks/{use-case}/` - recommended bundles for specific operating contexts
- `/agent-workflows/{workflow}/` - agent-assisted workflow guidance and guardrails
- `/guides/{topic}/` - practical decision guides and checklists
- `/methodology/` - scoring and editorial methodology

English is the primary language and uses root URLs. German localization may be added selectively under `/de/`.

## Repository Structure

- `src/_data/tools/` - structured tool records
- `src/_data/vendors/` - vendor records
- `src/_data/categories/` - category taxonomy
- `src/_data/scorecards/` - context-specific editorial scoring
- `src/_data/sources/` - source records used to support factual claims
- `src/_data/reviews/` - point-in-time review records and freshness signals
- `src/content/tools/` - tool profile editorial content
- `src/content/vendors/` - vendor profile content
- `src/content/categories/` - category guide content
- `src/content/comparisons/` - comparison pages
- `src/content/alternatives/` - alternative pages
- `src/content/stacks/` - stack recommendations
- `src/content/guides/` - guides and checklists
- `src/content/methodology/` - methodology pages
- `src/agent-workflows/` and `src/_data/agent-workflows/` - agent workflow pages and data
- `docs/` - product, content, data, design, strategy, and deployment documentation
- `scripts/` - validation and deployment helpers

## Technology

The site is intentionally simple:

- Eleventy for static site generation
- Nunjucks templates
- Markdown content
- YAML structured data
- Plain CSS
- Minimal vanilla JavaScript for optional search and filtering
- Cloudflare Workers Static Assets for hosting

Core pages should remain usable without JavaScript.

## Local Development

Required environment:

- Node.js 22 or newer
- pnpm 10.34.4

Install dependencies:

```sh
pnpm install --frozen-lockfile
```

Run the local development server:

```sh
pnpm dev
```

Build and validate the site:

```sh
pnpm check
```

Useful validation commands:

```sh
pnpm validate:data
pnpm validate:aeo
pnpm validate:links
```

## Deployment

The production domain is:

```text
https://tech-autonomy.eu
```

The static build output is:

```text
_site/
```

The project is structured for Cloudflare Workers Static Assets. See [Deployment](docs/deployment.md) for the deployment script, required environment, and Wrangler configuration.

## Documentation

- [Product](docs/product.md) - product concept, audience, boundaries, and language strategy
- [Data Model](docs/data-model.md) - durable entities and relationships
- [Content Model](docs/content-model.md) - page types, routes, SEO/AEO fields, and content contracts
- [Strategy](docs/strategy.md) - positioning, acquisition, monetization, and risks
- [Design System](docs/design-system.md) - minimal visual and UI foundation
- [Tech Stack](docs/tech-stack.md) - technical principles and stack choice
- [Quality Checklist](docs/quality-checklist.md) - publish-readiness checks
- [Style Guide](docs/style-guide.md) - editorial style rules
- [Changelog](docs/changelog.md) - system-level strategy, design, data, and workflow changes
- [Content Plan](working/content-plan.md) - planned editorial and directory expansion work
- [Competition](docs/research/competition.md) - adjacent products and differentiation
