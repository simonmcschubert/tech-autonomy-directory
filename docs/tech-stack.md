# Tech Stack

## Technical Goal

The site should be lightweight, ultrafast, durable, and easy to maintain as a solo operator.

Performance and maintainability matter more than framework features.

## Technical Principles

- Static HTML by default
- No client-side framework by default
- Minimal JavaScript
- Plain CSS using the minimal design system tokens
- Data-driven page generation
- Crawlable, semantic HTML
- No database until the data model demands one
- No paid infrastructure dependency for core publishing

## Design Dependency

The site should follow [Design System](design-system.md). The design system is intentionally small so the site can stay static, fast, and readable.

## Proposed Stack

| Layer | Choice | Note |
|---|---|
| Site generator | 11ty | https://www.11ty.dev/
| Templates | Nunjucks or Liquid |
| Content | Markdown |
| Structured data | YAML |
| Package manager | pnpm 10.x | Pinned in `package.json`; installs use the committed `pnpm-lock.yaml` |
| Styling | Plain CSS |
| JavaScript | Vanilla JS only for optional filters/search |
| Hosting | Cloudflare Workers Static Assets |
| Analytics | Plausible or Cloudflare Web Analytics | https://github.com/plausible/analytics
| Search | Static filters first; Pagefind only if needed |

## Performance Budget

Default target:

- HTML-first rendering
- No hydration framework
- Less than 50 KB CSS before compression
- Less than 20 KB first-party JS before compression on normal content pages
- No third-party scripts except analytics and approved embeds
- Lighthouse performance target: 95+
- Core pages usable without JavaScript

## Non-Goals

- No React/Vue/Svelte app shell
- No client-side rendering for content
- No complex backend for core publishing
- No full-text search service until needed
- No user accounts until paid workflows require them
