---
name: improve-seo
description: Improve Tech Autonomy SEO/AEO using Ubersuggest MCP data. Use when asked to audit SEO, diagnose ranking/indexing issues, find keywords, benchmark competitors, produce SEO content ideas, plan content improvements, or prioritize on-site SEO work for tech-autonomy.eu. Always gather relevant Ubersuggest MCP data before making recommendations.
---

# Improve SEO

Use this skill for SEO and AEO work on Tech Autonomy: audits, keyword research, competitor checks, content-gap discovery, content briefs, and implementation prioritization. The site is an AI-agent-first software stack decision toolbox for European SMBs, so SEO work must support useful, sourced, answerable software decisions rather than generic traffic capture.

## Non-Negotiables

- Always use Ubersuggest MCP data relevant to the task before giving SEO recommendations.
- If Ubersuggest MCP is unavailable, blocked, or returns no usable data, say that clearly and continue only with a caveated local/site analysis.
- Treat low authority as expected for a newly launched domain; prioritize controllable on-site, indexing, internal-linking, and content-quality improvements unless off-site strategy is requested.
- Keep claims evidence-linked: distinguish Ubersuggest measurements, local repo findings, and editorial judgment.
- Fit recommendations to the Tech Autonomy lens: European SMBs, software sovereignty, GDPR diligence, portability, lock-in, resilience, agent readiness, and AEO.

## Ubersuggest MCP Workflow

Use the available Ubersuggest tools according to the task:

- `domain_overview`: organic visibility, keyword count, traffic estimate, domain authority context.
- `site_audit` then `site_audit_status`: technical/on-page crawl summary. Poll until `result.done === true`.
- `site_audit_results`: affected URLs for priority issues from `issues_per_category`.
- `site_audit_pages`: crawled URL inventory and status codes.
- `pagespeed_audit`: desktop/mobile performance and Core Web Vitals lab metrics.
- `backlinks_overview` and `backlinks`: backlink/referring-domain context.
- `keyword_overview`: volume, CPC, SEO difficulty, and paid difficulty for seed and candidate keywords.
- `traffic_value`: use when available, but do not block the task if the account lacks access.

Default domain: `tech-autonomy.eu`.
Default crawl size: `150` unless the user asks for a broader crawl.
Default language/location: infer from the request; for English European SMB content, use English and state when Ubersuggest location data is limited.

## Task Routes

### SEO Audit Of This Website

1. Run `domain_overview`, `backlinks_overview`, `pagespeed_audit`, and `site_audit`.
2. If the audit is complete, inspect `overview` and `issues_per_category`.
3. Use `site_audit_results` for high-impact errors/warnings:
   - 4xx/5xx pages and broken internal links
   - duplicate/missing titles or meta descriptions
   - thin content and missing H1s
   - blocked pages, sitemap/robots issues, redirects, load-time issues
4. Use local repo checks when implementation is requested: generated HTML, sitemap, route templates, frontmatter, content collections, and validation scripts.
5. Prioritize by SEO impact, buyer intent, AEO fit, implementation ease, and cluster value.

For audit tables and priority labels, read `references/output-formats.md`.

### Find New Keywords

1. Start from durable topic clusters:
   - CRM for European SMBs
   - workflow automation and agent workflows
   - software sovereignty and GDPR diligence
   - alternatives and comparisons for SMB software tools
   - stack guides by segment/use case
2. Use Ubersuggest `keyword_overview` on seed queries and promising variations.
3. Favor query shapes that answer a buyer question:
   - `best {category} for European SMBs`
   - `{tool} alternative for small business`
   - `{tool} vs {tool} for small teams`
   - `GDPR compliant {category} for small business`
   - `self-hosted {category} for small business`
   - `{workflow} automation for service business`
4. Avoid keyword spam and near-duplicate pages. Merge close variants into one strong page when they answer the same decision.

For keyword scoring columns and opportunity scores, read `references/output-formats.md`.

### Find New SEO Content Ideas

1. Use Ubersuggest keyword evidence for seeds and variations before proposing ideas.
2. Map each idea to a repo page type:
   - category guide
   - tool profile
   - vendor profile
   - comparison page
   - alternative page
   - stack guide
   - methodology page
   - agent workflow guide
3. Require a specific target question and direct answer angle for each idea.
4. Prefer ideas that strengthen existing clusters before opening new clusters.
5. Name the needed source evidence and internal links for every idea.

For content-idea backlog and content-brief formats, read `references/output-formats.md`.

### Competitor Benchmarking

When keyword or content strategy depends on market context:

1. Pick 3-5 relevant competitors or adjacent sites.
2. Use Ubersuggest `domain_overview` on each competitor.
3. Use `keyword_overview` for shared seed queries and SERP-intent clues when available.
4. Compare by topic coverage, keyword difficulty, authority gap, and content angle.
5. Do not recommend copying competitors; use the benchmark to find gaps where Tech Autonomy can provide a more useful European SMB answer.

## Subagents

When multi-agent tools are available and the task is broad, use subagents to parallelize evidence gathering. Give each subagent a narrow task and require Ubersuggest-backed findings:

- `seo-audit`: site audit, pagespeed, broken links, duplicate metadata, thin pages.
- `keyword-research`: seed expansion, `keyword_overview` metrics, difficulty/intent scoring.
- `content-ideas`: map keyword opportunities to page types, target questions, and internal links.

Do not delegate reading this skill's instructions. The main agent owns synthesis, prioritization, and final recommendations.

## Implementation Mode

If the user asks to implement fixes:

1. Run relevant Ubersuggest MCP checks first.
2. Read `docs/style-guide.md`, `docs/content-model.md`, and `docs/quality-checklist.md` before content edits.
3. Fix source templates, frontmatter, data, or content collections; do not edit generated `_site` output.
4. Preserve existing content model fields and routes.
5. Run the repo validation/build command when feasible.
6. Inspect generated HTML and the sitemap for metadata/indexability verification.
7. If useful and available, re-run Ubersuggest audit checks after deployment or when the user asks for live confirmation.

## Final Answer Shape

For audits: lead with highest-priority issues and affected URLs.

For keyword/content research: lead with prioritized opportunities and the decision each page should answer.

For implementation work: summarize changed files, verification commands, and caveats such as Ubersuggest access limits or low data for a newly launched domain.
