# SEO/AEO And Trust Implementation Tasks

> Active non-content implementation task. Page creation tasks belong in `working/content-plan.md`; completed pivot and content planning files belong in `working/done/`.

## Goal

Make SEO and Answer Engine Optimization support the sovereignty pivot.

The site should generate pages that are answerable, extractable, crawlable, source-backed, and careful with privacy/compliance claims. Answer engines should be able to quote the recommendation without stripping away the important caveat.

## Scope

- Keep the existing SEO/AEO metadata contract.
- Add visible trust and diligence signals for sovereignty, privacy, and resilience.
- Validate that published pages do not make unsupported compliance, hosting, privacy, resilience, or agent-safety claims.
- Render direct answers, related questions, review metadata, source lists, and structured data.
- Keep important content server-rendered and included in the sitemap.

## Status As Of 2026-06-28

Implemented:

- Direct-answer component is rendered on article, category, and tool pages where frontmatter/data provides it.
- Review metadata component is rendered on article and category pages.
- Tool profiles render a visible `Sovereignty Signals` block.
- Category cards expose GDPR fit, lock-in, recovery, jurisdiction, and hosting signals.
- Structured data exists for breadcrumbs, tool profiles, reviews, and articles.
- `scripts/validate-data.js` validates sovereignty field values and catches risky published claims around GDPR compliance, sovereignty, and resilience.
- `npm run check` validates data and builds the site.

Still open:

- Add a dedicated generated-HTML validation script such as `scripts/validate-aeo.js`.
- Validate built HTML for one H1, direct-answer block, canonical URL, and schema where required.
- Validate direct-answer word count and `follow_up_questions` count for major pages.
- Add or standardize visible related-question rendering as a reusable component.
- Add source lists to article pages that make changeable factual buying claims, not only generated tool pages.
- Add `FAQPage` and `ItemList` schema only where the visible page content warrants it.
- Add future `hreflang` support before German pages ship.

## Implementation Checklist

1. Keep content frontmatter support
   - Require `seo.primary_query`, `seo.secondary_queries`, `seo.search_intent`, `seo.target_question`, `seo.direct_answer`, `seo.schema_type`, `seo.reviewed_by`, and `seo.last_updated`.
   - Require `aeo.answer_summary` and `aeo.follow_up_questions`.
   - Ensure direct answers include the caveat when the page discusses GDPR, sovereignty, hosting, self-hosting, or agent delegation.

2. Add sovereignty trust components
   - Add or extend components for direct answer, related questions, review metadata, source lists, and structured data.
   - Add a visible "Sovereignty signals" block for relevant tool/category/comparison pages.
   - Include fields such as jurisdiction, EU hosting/data residency, DPA, subprocessor list, self-hosting, open-source status, export path, backup/recovery signal, and lock-in note where data exists.
   - Show `unknown` or "confirm during diligence" honestly rather than hiding gaps.

3. Add schema generation carefully
   - Add `Article` schema for editorial pages.
   - Add `SoftwareApplication` and truthful `Review` schema for tool profiles.
   - Add `FAQPage` schema only when visible follow-up questions exist.
   - Add `BreadcrumbList` schema for nested pages.
   - Add `ItemList` schema for category/tool list pages where useful.
   - Do not add schema claims for GDPR compliance, certification, or security posture unless the visible page and sources support the exact claim.

4. Update templates
   - Add direct-answer blocks near the top of tool, category, comparison, alternative, stack, methodology, guide, and agent workflow pages.
   - Add visible review metadata near the direct answer or source area.
   - Add related-question sections before sources/disclosures.
   - Add source lists to pages that include changeable factual buying claims.
   - Update tool/category/comparison templates so sovereignty signals are visible rather than buried in prose.
   - Ensure generated tool and agent workflow pages have equivalent SEO/AEO fields from structured data.

5. Extend validation
   - Require SEO/AEO fields for online editorial content.
   - Validate `direct_answer` is present and roughly 40-70 words, allowing explicit exceptions.
   - Validate `schema_type` is one of the supported values.
   - Validate `follow_up_questions` has at least 3 items for major guide/comparison/alternative pages.
   - Validate generated HTML includes one H1, one direct-answer block, canonical URL, and schema when required.
   - Add claim-discipline checks for risky phrases such as "GDPR compliant", "sovereign", "secure", "EU hosted", "self-hosted", "open source", and "resilient" so published pages require a source record or explicit caveat.
   - Validate every published tool page with a sovereignty block has sourceable vendor/privacy URLs or visible unknowns.

6. Add QA command
   - Add or extend a script such as `scripts/validate-aeo.js`.
   - Include it in `npm run check`.
   - Check generated HTML, not only source frontmatter.
   - Fail on schema that describes content not visible on the page.

7. Crawlability and sitemap
   - Confirm `/guides/`, `/agent-workflows/`, and workflow detail pages are included in the sitemap when published.
   - Confirm canonical URLs are correct.
   - Review `robots.njk` for relevant crawler access.
   - Prepare future `hreflang` support for German pages, but do not create German pages until the content plan gate is met.

8. Measurement hooks
   - Keep target question, primary query, page type, and cluster fields available for Search Console and analytics mapping.
   - Add a future reporting note for tracking snippets, AI Overview visibility, AI referral traffic, impressions, internal clicks into tool profiles, and conversions.
   - Track sovereignty-intent pages separately from general software-intent pages.

## Acceptance Criteria

- `npm run check` validates data, build, and SEO/AEO page contracts.
- Every online guide/comparison/alternative/stack/workflow page has a direct answer and target question.
- Tool pages expose sovereignty/privacy/resilience signals in visible HTML where relevant.
- JSON-LD is present only when it matches visible content.
- No published page makes an unsupported GDPR, hosting, self-hosting, open-source, security, or resilience claim.
- The site remains fully usable without client-side JavaScript.
- Mobile pages have no horizontal overflow after the new components are added.
