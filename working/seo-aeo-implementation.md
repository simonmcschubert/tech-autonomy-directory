# SEO/AEO Implementation Tasks

## Goal

Make SEO and Answer Engine Optimization a first-class publishing layer for the agent-first software directory.

The app should generate pages that are answerable, extractable, crawlable, source-backed, and schema-ready by default.

## Scope

- Add SEO/AEO metadata fields to content frontmatter and generated data pages.
- Render direct-answer, related-question, review-meta, and source-trust components.
- Add JSON-LD schema that matches visible page content.
- Validate that online pages meet the minimum SEO/AEO contract.
- Keep all important content server-rendered and included in the sitemap.

## Implementation Checklist

1. Add content frontmatter support
   - Add `seo.primary_query`, `seo.secondary_queries`, `seo.search_intent`, `seo.target_question`, `seo.direct_answer`, `seo.schema_type`, `seo.reviewed_by`, and `seo.last_updated`.
   - Add `aeo.answer_summary` and `aeo.follow_up_questions`.
   - Update existing online content files incrementally.

2. Add reusable components
   - `src/_includes/components/direct-answer.njk`
   - `src/_includes/components/related-questions.njk`
   - `src/_includes/components/review-meta.njk`
   - `src/_includes/components/structured-data.njk`

3. Add schema generation
   - Add `Article` schema for editorial pages.
   - Add `SoftwareApplication` and truthful `Review` schema for tool profiles.
   - Add `FAQPage` schema only when visible follow-up questions exist.
   - Add `BreadcrumbList` schema for nested pages.
   - Add `ItemList` schema for category/tool list pages where useful.

4. Update templates
   - Add direct-answer blocks near the top of tool, category, comparison, alternative, stack, methodology, and agent workflow pages.
   - Add related-question sections before sources/disclosures.
   - Add visible review metadata near the top or near sources.
   - Ensure generated tool and agent workflow pages have equivalent SEO/AEO fields from structured data.

5. Extend validation
   - Require SEO/AEO fields for online editorial content.
   - Validate `direct_answer` is present and roughly 40-70 words, allowing explicit exceptions.
   - Validate `schema_type` is one of the supported values.
   - Validate `follow_up_questions` has at least 3 items for major guide/comparison/alternative pages.
   - Validate generated HTML includes one H1, one direct-answer block, canonical URL, and schema when required.

6. Add QA command
   - Add a script such as `scripts/validate-aeo.js`.
   - Include it in `npm run check`.
   - Check generated HTML, not only source frontmatter.

7. Crawlability and sitemap
   - Confirm `/agent-workflows/` and workflow detail pages are included in the sitemap.
   - Confirm canonical URLs are correct.
   - Review `robots.njk` for relevant crawler access.
   - Prepare future `hreflang` support for German pages.

8. Measurement hooks
   - Define fields for target question, primary query, and page type so Search Console and analytics work can be mapped back to content.
   - Add a future reporting note for tracking snippets, AI Overview visibility, AI referral traffic, impressions, and conversions.

## Acceptance Criteria

- `npm run check` validates data, build, and SEO/AEO page contracts.
- Every online guide/comparison/alternative/stack/workflow page has a direct answer and target question.
- Tool pages expose agent-first verdicts in visible HTML.
- JSON-LD is present only when it matches visible content.
- The site remains fully usable without client-side JavaScript.
- Mobile pages have no horizontal overflow after the new components are added.
