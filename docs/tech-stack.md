# Tech stack

| Layer | Choice |
|---|---|
| Data | YAML in `data/`, validated by `scripts/v2/validate.js` |
| Research | AI vendors run as T3 Code child tasks (`verify-offerings` skill); quote checker in `lib/v2/quotes.js` (fetch, headless Chromium fallback, pdfjs-dist for PDFs) |
| Site | Eleventy 3, Nunjucks, plain CSS (light and dark), JavaScript finder with shared filtering and ranking for the MCP server |
| API | Static JSON and CSV generated at build time |
| MCP | Cloudflare Worker, stateless streamable HTTP, no SDK dependency |
| Hosting | Cloudflare Workers with static assets |
| Packages | pnpm 10.34.4, committed lockfile, install scripts disabled |

Principles: static HTML first, pages usable without JavaScript, scores computed from data, no database, no accounts, no third-party scripts.
