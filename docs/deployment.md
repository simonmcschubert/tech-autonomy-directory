# Deployment

## Cloudflare Workers Static Assets

The app is structured for Cloudflare Workers Static Assets.

Build output:

```text
_site/
```

Deployment config:

```text
wrangler.jsonc
```

The Worker assets config points Cloudflare at the Eleventy output directory and uses the generated `/404.html` page for missing routes.

## Build Command

Use this command in the deployment environment:

```sh
npm run build:worker
```

This runs data validation and then builds the static site. The command does not deploy anything and does not call the Wrangler CLI.

## Output Directory

Use this output directory:

```text
_site
```

## Required Environment

- Node.js
- npm

No runtime environment variables are required for the static site.
