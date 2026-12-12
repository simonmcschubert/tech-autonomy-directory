# Task 1: SEO/AEO Foundations

## Goal

Ship the baseline crawl/share/extract machinery that the product's #1 principle
("Content is AEO and SEO optimized") depends on. These are concrete, verified
gaps in the current build — distinct from the broader editorial plan in
[seo-aeo-implementation.md](seo-aeo-implementation.md), which this task unblocks.

## Why

The data model already contains everything answer/search engines want (scores,
reviews, sources, breadcrumbs), but none of it reaches the rendered HTML. A
`grep` of `src/` for `application/ld+json`, `og:`, and `twitter:` returns
nothing, and the canonical/sitemap URLs all point at a placeholder domain.

## Verified Gaps

- **No JSON-LD structured data** anywhere in the output.
- **No Open Graph / Twitter Card tags** in `src/_includes/layouts/base.njk`.
- **Placeholder domain** `https://example.com` in `src/_data/site.json:4`,
  which propagates into canonical links, `sitemap.xml`, and `robots.txt`.
- **Thin sitemap** (`src/sitemap.njk`): iterates `collections.all` unfiltered,
  so it lists `/robots.txt` and itself; has no `<lastmod>` despite
  `reviewed_at` dates being available.

## Implementation Checklist

1. Environment-driven site URL
   - Replace the hardcoded `url` in `src/_data/site.json` with an env-driven
     value (e.g. `SITE_URL`) so prod vs. preview differ; default to the real
     production domain.
   - Confirm canonical (`base.njk:8`), sitemap `<loc>`, and `robots.njk` all
     pick up the new value.

2. Social/share metadata in `base.njk`
   - Add `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`,
     and `twitter:card` (+ `twitter:title`/`twitter:description`).
   - Add `og:image` with a per-page override and a site-wide default asset.

3. Structured data include
   - Add `src/_includes/components/structured-data.njk` (coordinate with the
     `structured-data.njk` already planned in seo-aeo-implementation.md — build
     one component, not two).
   - `BreadcrumbList` wherever breadcrumbs render (tool, category, comparison,
     alternative, stack pages).
   - `SoftwareApplication` + truthful `Review` / `AggregateRating` on tool
     profiles, sourced from scorecards/reviews.
   - `Article` for editorial pages; `FAQPage` only when visible follow-up
     questions exist.
   - Emit JSON-LD only when it matches visible page content.

4. Sitemap hardening (`src/sitemap.njk`)
   - Exclude non-content routes (`robots.txt`, `sitemap.xml`, `404`).
   - Add `<lastmod>` from the relevant review/content date where available.

## Acceptance Criteria

- No `example.com` strings appear in built `_site/` output.
- Tool, category, comparison, alternative, and stack pages each emit valid
  JSON-LD that mirrors their visible content (validates in a schema linter).
- Every page emits Open Graph + Twitter tags with a working image.
- `sitemap.xml` contains only real content URLs and includes `<lastmod>`.
- Site remains fully functional without client-side JavaScript.
