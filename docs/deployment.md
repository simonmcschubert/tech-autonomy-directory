# Deployment

Production: https://tech-autonomy.eu on Cloudflare Workers with static assets (`wrangler.jsonc`).

- Eleventy builds the site to `_site/`, including `_redirects` (v1 URLs to v2 pages) and `_headers` (CORS for `/api/*`).
- The Worker `worker/index.mjs` answers `/mcp` (MCP server, `run_worker_first`) and hands every other request to the assets binding `ASSETS`. Missing pages use `/404.html`.

## Deploy

```sh
./scripts/deploy-cloudflare.sh            # or: pnpm deploy
./scripts/deploy-cloudflare.sh --dry-run
```

`pnpm deploy` installs from the lockfile, runs `pnpm build:worker` (= `pnpm check`: validation, build with `SITE_URL=https://tech-autonomy.eu`, tests, link check) and then `wrangler deploy`. Wrangler needs a Cloudflare API token with Workers edit rights (`CLOUDFLARE_API_TOKEN`); store only a reference to it, never the value.

## Environment

- Node.js 22+, pnpm 10.34.4 via Corepack. `.npmrc` disables install scripts; review a dependency before changing that.
- `SITE_URL` sets canonical URLs, the sitemap and `robots.txt`. No runtime variables.

## After the v2 launch

- Turn off Cloudflare's managed `robots.txt`, so the site's own `robots.txt` applies (allows search and AI answer bots, blocks AI training crawlers).
- Check the redirects for the most visited v1 URLs.
