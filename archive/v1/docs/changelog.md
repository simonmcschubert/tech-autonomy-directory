# Changelog

This changelog records system-level changes to Tech Autonomy.

Update this file when strategy, product direction, information architecture, data contracts, scoring, validation, publishing workflow, design system, build/deployment, or agent workflow guidance changes materially.

Do not update it for routine content additions, content-only rewrites, new tool profiles, new vendor profiles, new category pages, or other editorial production unless the work changes the system itself.

## Unreleased

### Information Architecture

- Added a `/guides/` index hub (`src/guides/index.njk`) and a "Guides" main-nav entry. `/guides/` was previously the only content section without an index page, so published guides were reachable only by direct URL and had no hub linking to them. The hub lists every `guideContent`-tagged page in two groups (Guides and Checklists, split by eyebrow), giving the guides internal-link and crawl equity like the other section indexes.

### Build And Validation

- Added `scripts/validate-links.js`, a dependency-free broken-internal-link checker that scans the built `_site` and fails on any `/...` link that does not resolve to a generated page. Wired into the `validate:links` script and the `check` chain, so CI and the deploy gate now catch broken internal links.
- Hardened the CI workflow with least-privilege `permissions: contents: read` and a `concurrency` group that cancels superseded in-progress runs.

### Changed

- Tool profile pages now link their category eyebrow to the category hub, adding reciprocal tool ↔ category-hub internal linking (hubs already list their tools). The link renders only when the category is published, so tools in unpublished categories fall back to plain text.

### Accessibility

- Restored a visible keyboard focus indicator on the site-search field (the modal's input previously suppressed its focus ring) by moving the ring to the search bar's `:focus-within` state.
- Added an `aria-live="polite"` status region to the tool directory result count so filtering is announced to screen readers.
- Implemented the listbox/combobox ARIA pattern for site search: the input is a `combobox` with `aria-expanded` and `aria-activedescendant`, results are `option`s, and the search trigger exposes `aria-haspopup`/`aria-expanded`.
- Added a focus trap to the search modal so keyboard focus cannot move to the page behind the open dialog.

## 2026-06-30

### Data Validation

- Added `OSL-3.0` (Open Software License 3.0) to the license allowlist in `scripts/validate-data.js` to support the UVdesk Community tool profile; the allowlist previously only covered common permissive and copyleft SPDX identifiers.

### Changed

- Added draft-preview behavior for local builds through `CONTENT_PREVIEW=true`, so local testing can include draft Markdown, draft agent workflow records, and unpublished data records while production output remains gated to publishable content.
- Tightened the directory content creation skill with mandatory tool-profile frontmatter, required page sections, tool-specific Agent Fit guidance, GDPR/data-handling requirements, pricing signals, setup burden, lock-in notes, and stronger validation steps.

### Added

- Added a dedicated revision skill for improving existing directory posts against the style guide, content model, SEO/AEO requirements, evidence standards, recommendation quality, and publish-readiness checks.

## 2026-06-28

### Strategic Pivot To Software Sovereignty

- Repositioned the product from a broad agent-first software directory into a practical sovereignty-aware software stack decision toolbox for European SMBs.
- Updated the core promise to focus on practical control over data, vendors, automation, recovery, implementation burden, lock-in, and agent governance rather than European-only or open-source purity.
- Added sovereignty as a consistent product lens across strategy, product, content model, data model, style guide, keyword map, methodology, home page, category pages, tool pages, and review components.
- Added new sovereignty-led guide directions, including digital sovereignty software stacks, resilient SMB stacks, and software sovereignty checklists.
- Introduced visible sovereignty signals and review metadata components so recommendations can expose evidence, review freshness, and buyer diligence needs.

### Data Model And Validation

- Expanded tool data to include practical sovereignty signals such as data residency notes, DPA status, subprocessor status, export depth, backup/recovery signal, portability notes, and sovereignty notes.
- Clarified that `agent_operability` stores factual action-surface signals, while scorecards store editorial judgment.
- Strengthened validation around entity folders, required fields, stable IDs, filter contracts, score dimensions, license values, adoption signals, content statuses, automation surfaces, and sovereignty field option values.
- Enforced publication status for rendered Markdown content and data-driven workflow pages, so draft/archive records are not accidentally published.
- Added a `published: false` gate for data-rendered tools and categories, since their `status` field describes product lifecycle rather than publication state.

### SEO And AEO System

- Documented the shared SEO/AEO frontmatter contract across docs and templates, including primary query, search intent, target question, direct answer, schema type, last-updated, answer summary, and follow-up questions.
- Added answer-first page expectations so strategic pages lead with direct, extractable answers while keeping caveats and source-backed judgment visible.
- Added JSON-LD, Open Graph metadata, canonical URL handling through environment-aware site URL configuration, and supporting components for direct answers and review metadata.
- Improved the content plan with stronger guardrails, quality gates, topical authority sequencing, and a clearer distinction between acquisition content and system changes.

### Content Architecture

- Formalized the page model around tool profiles, vendor profiles, category guides, alternatives, comparisons, stack guides, agent workflow guides, methodology pages, and future reports.
- Added stack guides and agent workflow guides as first-class content types so the product can recommend operating bundles and governed automation workflows, not only individual tools.
- Made category guides answer-first hubs with clearer recommendation tables, trade-off sections, follow-up questions, and links into supporting profiles and comparisons.
- Fixed category guide body rendering so category pages can display their Markdown content instead of only data-driven scaffolding.

### Design And Frontend

- Redesigned the site toward a modern editorial data-product interface: calmer layout, stronger hierarchy, clearer cards/tables, better article surfaces, and more visible decision signals.
- Adopted native system fonts and removed the Google Fonts dependency to improve performance, privacy posture, and operational simplicity.
- Established the minimal design system around neutral surfaces, restrained orange accents, compact typography, simple borders, flat components, readable comparison tables, and accessible focus states.
- Added client-side tool directory filters backed by data contracts and validated filter IDs, while keeping core content static and crawlable.

### Build, Hosting, And Repo Hygiene

- Scaffolded the site as an 11ty static app using Nunjucks, Markdown, YAML data, plain CSS, and minimal vanilla JavaScript.
- Added Cloudflare Workers Static Assets configuration as the deployment target.
- Added local build and preview tooling, including validation before build, clean `_site` output generation, and a small static file server.
- Added repo hygiene around ignored build output, README links, CI/check workflow expectations, and fail-fast YAML/frontmatter errors.

### Agent-First Operating Model

- Documented the agent-ready directory model and then made agent readiness a core product criterion rather than an AI-feature label.
- Added score dimensions and guidance for agent readiness, agent governance, agent actionability, and agent recovery.
- Added agent workflow data for governed, semi-delegated business processes with trigger, required surfaces, recommended tools, delegation boundaries, and failure modes.
- Updated strategy and content rules to treat agent readiness as a governance and recovery question: agents must be able to perceive state, take bounded actions, stay within approval rules, and recover from mistakes.

## 2026-06-27

### Initial System Foundation

- Created the 11ty-based directory app and repository structure.
- Established the first structured directory data layer for tools, vendors, categories, filters, ratings, and content-driven pages.
- Added the first content style guide, product docs, strategy docs, data model docs, content model docs, tech stack docs, design system docs, and deployment docs.
- Added the first SEO/AEO workflow direction and the initial 100-piece content plan.
- Added baseline CRM content, comparison, and alternative page patterns that later became the basis for the stricter content contracts.
