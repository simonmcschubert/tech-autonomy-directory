# Deployment

## Cloudflare Workers Static Assets

The app is structured for Cloudflare Workers Static Assets.

Production domain:

```text
https://tech-autonomy.eu
```

Build output:

```text
_site/
```

Deployment config:

```text
wrangler.jsonc
```

The Worker assets config points Cloudflare at the Eleventy output directory and uses the generated `/404.html` page for missing routes.

## Deployment Script

Deploy from a local checkout with:

```sh
./scripts/deploy-cloudflare.sh
```

The script follows the same pattern as the personal website deployment script: it loads `.nvmrc` through nvm when available, then delegates to `npm run deploy`.

`npm run deploy` installs dependencies from the committed pnpm lockfile, builds the production site with `SITE_URL=https://tech-autonomy.eu`, and runs `wrangler deploy`.

Wrangler arguments can be passed through:

```sh
./scripts/deploy-cloudflare.sh --dry-run
```

## Build Command

Use this command in the deployment environment:

```sh
pnpm build:worker
```

This runs data validation and then builds the static site. The command does not deploy anything and does not call the Wrangler CLI.

## Output Directory

Use this output directory:

```text
_site
```

## Required Environment

- Node.js 22 or newer
- pnpm 10.34.4, activated by Corepack or another pinned pnpm install
- Cloudflare Wrangler, installed from this repo's dev dependencies

Production builds should set:

```sh
SITE_URL=https://tech-autonomy.eu
```

`SITE_URL` is used for canonical URLs, Open Graph URLs, `robots.txt`, and `sitemap.xml`. No runtime environment variables are required after the static site is built.

## Dependency Install

Install dependencies with the committed pnpm lockfile:

```sh
pnpm install --frozen-lockfile
```

The repository pins pnpm in `package.json` and keeps install lifecycle scripts disabled in `.npmrc` to reduce package-manager supply-chain exposure. If a future dependency truly requires an install script, review it before changing that setting.
