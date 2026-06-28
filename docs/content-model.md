# Content Model

## Purpose

The content model defines publishable page types. It should stay separate from the data model: data entities describe tools and evaluations; content pages package that data for reader intent, search demand, answer-engine extraction, and sovereignty-aware decision making.

Every publishable page should be useful to three readers at once:

- A human operator deciding what to choose or avoid.
- A search engine deciding what query the page satisfies.
- An answer engine deciding whether the page can be quoted, summarized, and trusted.

After the sovereignty pivot, every substantive page should make the relevant control trade-off explicit: vendor jurisdiction, hosting or data residency, privacy evidence, export and migration path, resilience, lock-in, and agent/automation governance where relevant.

Automation content has an extra burden: it must distinguish true FOSS/open-source tools, source-available/self-hostable tools, and proprietary hosted services. A sovereignty-aware automation hub should not imply that n8n, Make, Zapier, and Activepieces cover the whole control spectrum. It should include credible open-source options such as Node-RED, Huginn, Windmill, Automatisch, Kestra, and Activepieces where source review supports the claim.

## Page Types

| Page Type | Primary Job | Data Used |
|---|---|---|
| Tool profile | Explain whether a tool is a good fit for European SMBs | Tool, Vendor, Scorecard, Sources, Reviews, Disclosures |
| Vendor profile | Explain the company behind tools | Vendor, Tools, Sources, Disclosures |
| Category guide | Help readers choose within a software category | Category, Tools, Scorecards, Comparisons |
| Alternative page | Capture "X alternative" demand and recommend substitutes | Tool, Category, Comparisons, Scorecards |
| Comparison page | Help readers choose between named tools | Comparison, Tools, Scorecards |
| Stack guide | Recommend a coherent tool bundle for a use case | Stack, Use Case, Segment, Tools |
| Agent workflow guide | Explain which tools can safely support a delegated workflow | Use Case, Segment, Tools, Scorecards, Sources |
| Methodology page | Explain scoring and editorial principles | Score Dimensions, Review Process |
| Report page | Package deeper research or paid assets | Tools, Categories, Scores, Editorial Analysis |

## Directory Discovery Model

The competitive set shows that category browsing and simple control filters are the main discovery surface for European-alternative directories. This site should use that pattern, but keep the product promise narrower: help a European SMB decide what is sovereign enough for a concrete operating stack.

Use three distinct discovery layers:

- **Category hubs:** stable software markets such as CRM, workflow automation, knowledge base, project management, customer support, workspace suites, and AI productivity.
- **Use-case paths:** practical buyer jobs such as "sales CRM for a service business", "self-hostable automation", "agent-assisted support triage", or "knowledge base for AI retrieval".
- **Control filters:** factual and sourceable signals such as EU/EEA vendor, EU hosting, self-hosting, open-source status, DPA availability, subprocessors, export depth, API/webhooks, audit logs, and agent governance.

Do not create a new category for every competitor keyword. If a label is mainly a search synonym or competitor-market label, store it as a category alias, tag, or external category mapping and route readers into the nearest stable category hub.

Recommended first category hubs:

- CRM
- Workflow Automation
- Knowledge Base
- Customer Support
- Project Management
- Workspace Suites
- AI Productivity

Later category expansion should be driven by content depth and SMB stack relevance, not only by competitor category count. Good next candidates are analytics, accounting, email marketing, forms, identity/access, file storage, password management, e-signature, appointment scheduling, and no-code/internal tools.

## Sovereignty Content Contract

Pages that recommend tools for European SMBs should distinguish three things:

- **Evidence:** source-backed vendor facts such as jurisdiction, DPA, subprocessors, hosting/data residency, export, API, and self-hosting.
- **Editorial judgment:** whether those facts are good enough for the use case.
- **Buyer diligence:** what the reader must still verify before signing or migrating.

Do not certify GDPR compliance, sovereignty, security, or legal suitability. Use "sovereign enough" when the recommendation is pragmatic rather than absolute.

## Source ID Contract

Editorial pages can include `source_ids` in frontmatter. Each ID must reference a record in `src/_data/sources/`; `scripts/validate-data.js` validates the reference and `layouts/article.njk` renders a visible source list.

Use `source_ids` whenever a page makes changeable factual claims about:

- vendor jurisdiction, headquarters, or EU presence
- DPA availability, subprocessors, privacy documentation, or security documentation
- hosting regions, data residency, cloud/self-hosted differences, or vendor jurisdiction
- open-source/FOSS license, source-available status, self-hosting, or enterprise/community boundaries
- pricing, plan thresholds, usage limits, or cost cliffs
- export formats, API/webhook support, audit logs, backup, recovery, or workflow portability
- AI, agent, automation, MCP, or integration capabilities
- adoption, ecosystem breadth, market position, or repository popularity

`source_ids` are not required for pure editorial judgment, but the judgment must be visibly framed as judgment and not as a factual vendor claim.

## SEO/AEO Content Contract

Every online content page should map to a specific answerable question, not only a broad keyword. The best answer should appear near the top of the page in visible, server-rendered HTML.

Required page-level fields for editorial content:

```yaml
seo:
  primary_query: best CRM for small European business
  secondary_queries:
    - GDPR compliant CRM for small business
    - privacy conscious CRM Europe
  search_intent: comparison
  target_question: What is the best CRM for a privacy-conscious small European service business?
  direct_answer: Pipedrive is usually the safest first CRM for sales-led service teams that need a focused, exportable system they can govern. Brevo is stronger when communication and European vendor posture matter more, while Zoho and HubSpot need clearer admin ownership because their broader suites increase lock-in.
  schema_type: Article
  reviewed_by: Simon
  last_updated: 2026-06-27
aeo:
  answer_summary: Start with the CRM your team can keep clean, export, govern, and recover before adding broad automation.
  follow_up_questions:
    - Which CRM has the lowest implementation burden?
    - Which CRM has the clearest export path?
    - What CRM data should an automation or agent be allowed to update?
source_ids:
  - source_example_vendor_privacy_2026_06
  - source_example_export_docs_2026_06
```

`direct_answer` should usually be 40-70 words. It should answer the target question directly before nuance, caveats, or supporting detail.

Recommended `search_intent` values:

- `best_tools`
- `comparison`
- `alternative`
- `how_to`
- `checklist`
- `definition`
- `pricing`
- `methodology`
- `troubleshooting`

Recommended `schema_type` values:

- `Article`
- `FAQPage`
- `HowTo`
- `ItemList`
- `SoftwareApplication`
- `Review`
- `BreadcrumbList`

Schema must match visible page content. Do not add FAQ schema unless the questions and answers are visible on the page. Do not add review schema unless the visible page includes the rating and review context.

## Route Model

English is primary and unprefixed:

```text
/tools/{tool}/
/vendors/{vendor}/
/categories/{category}/
/alternatives/{tool}-alternative/
/comparisons/{tool-a}-vs-{tool-b}/
/stacks/{use-case}/
/agent-workflows/{workflow}/
/methodology/
/guides/{topic}/
/reports/{report}/
```

German routes are selective and live under `/de/`:

```text
/de/tools/{tool}/
/de/kategorien/{category}/
/de/alternativen/{tool}-alternative/
/de/vergleiche/{tool-a}-vs-{tool-b}/
/de/ratgeber/{topic}/
```

## Page Contracts

### Tool Profile

Must answer:

- Is this tool a good choice for the target buyer?
- What is this tool best for?
- Who should avoid it?
- How does it score for European SMB use?
- What are the GDPR, hosting, cost, complexity, automation, agent-readiness, and lock-in trade-offs?
- What can safely be delegated to an agent in this tool?
- Which actions need human approval, auditability, or rollback planning?
- When was it last reviewed?
- Which sources support factual claims?

SEO/AEO requirements:

- Start with a direct answer to "Is [tool] a good [category] for European SMBs?"
- Include extractable best-for and avoid-if statements.
- Include visible score, review date, source, and vendor signals.
- Use `SoftwareApplication`, `Review`, and `BreadcrumbList` schema where truthful.

### Category Guide

Must answer:

- What should a small European team choose in this category?
- Which tools are best for which use cases?
- Which tools are best for agent-assisted operations?
- What trade-offs matter most in this category?
- Which tools are overkill, risky, or poor fits?
- For automation categories, which options are FOSS/open-source, source-available/self-hostable, or proprietary hosted?
- Which public filters matter most in this category, and which ones are misleading shortcuts?

SEO/AEO requirements:

- Start with a direct answer to the category buyer question.
- Include a concise recommendation table by use case.
- Include follow-up questions covering agent readiness, GDPR, setup burden, cost, lock-in, and alternatives.
- For automation hubs, include a visible license/control column and avoid treating source-available tools as equivalent to FOSS tools.
- Include a short "how to filter this category" section for high-intent directory users.
- Use `Article`, `ItemList`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Alternative Page

Must answer:

- Why are readers looking for an alternative?
- Which alternatives fit which situations?
- Which alternative is best for European SMBs?
- What does the original tool still do better?

SEO/AEO requirements:

- Start with a direct answer naming the best alternatives by reason for switching.
- Include a table that maps switching reason to shortlist.
- Include follow-up questions about migration, cost, lock-in, GDPR, and agent-readiness trade-offs.
- Use `Article`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Comparison Page

Must answer:

- Which tool should a reader choose, and when?
- How do the tools compare by use case, not only by features?
- What are the hidden switching, setup, maintenance, or agent-governance costs?
- If either tool is open-source, source-available, or self-hostable, what license, hosting, maintenance, upgrade, and backup burden comes with that control?

SEO/AEO requirements:

- Start with a direct choose-this-if answer.
- Include a decision table near the top.
- Include follow-up questions for "which is better for..." variants.
- Use `Article`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Stack Guide

Must answer:

- What complete stack should this organization use?
- Why do the tools work together?
- Which parts of the workflow can be delegated to agents?
- What should be avoided?
- What is the simplest viable version of the stack?

SEO/AEO requirements:

- Start with the recommended stack in one direct answer.
- Include a stack-layer table.
- Include implementation steps or a first-30-days sequence when useful.
- Use `Article`, `HowTo`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Agent Workflow Guide

Must answer:

- What job should the agent help with?
- Which tools provide the required data, events, and action surfaces?
- What should the agent be allowed to do automatically?
- What should require human approval?
- What can go wrong, and how can the team recover?
- Which sources support claims about APIs, permissions, logs, integrations, and data handling?

SEO/AEO requirements:

- Start with the workflow's job, tool shortlist, and approval boundary.
- Include extractable "agent can" and "human approval required" lists.
- Include failure modes and recovery notes.
- Use `Article`, `HowTo`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Methodology Page

Must answer:

- What does this score, process, or principle mean?
- How should readers interpret the score?
- What does the score not claim?
- What evidence is used?

SEO/AEO requirements:

- Start with a short definition.
- Include a scannable checklist or score interpretation table where useful.
- Link to pages where the methodology is applied.
- Use `Article`, `FAQPage`, and `BreadcrumbList` schema where truthful.

### Open-Source Automation Guide

Must answer:

- Which automation tools are genuinely FOSS/open-source, source-available/self-hostable, or proprietary hosted?
- Which tools are realistic for European SMBs without dedicated platform engineering?
- What maintenance, security, backup, upgrade, and workflow-recovery burden comes with more control?
- Which tools are better for operator-friendly workflows versus technical event-driven automation or orchestration?
- Which source records support license, repository, hosting, and product-boundary claims?

SEO/AEO requirements:

- Primary route: `/guides/open-source-automation-tools-smb/`
- Primary query: `open source automation tools`
- Include a table separating FOSS/open-source, source-available, and proprietary hosted tools.
- Include n8n as the dominant source-available/self-hostable benchmark, but do not label it as clean FOSS unless the source record supports that exact claim.
- Include credible FOSS/open-source candidates such as Activepieces, Node-RED, Huginn, Windmill, Automatisch, and Kestra where source records are present.
- Use `Article`, `FAQPage`, and `BreadcrumbList` schema where truthful.

## Editorial Requirements

Every guide, comparison, alternative, and stack page should include:

- Answer-first introduction
- Target question and direct answer in visible HTML
- Clear recommendation
- Comparison table where useful
- "Best for" and "avoid if" sections
- Agent delegation notes where relevant
- Related follow-up questions
- Internal links to relevant tool profiles
- Visible last-reviewed date
- Source links for factual claims
- `source_ids` in frontmatter when factual buying claims are changeable or vendor-specific
- Commercial disclosure where relevant

## SEO/AEO Requirements

Pages should be easy for search engines and answer engines to parse:

- One clear H1
- A direct answer block near the top
- Question-shaped H2/H3 sections
- Short paragraphs
- Tables for comparisons
- Visible author, reviewer, or review-date signals
- Visible sources for factual claims
- Related questions answered on-page or linked internally
- Structured data where appropriate
- Canonical URL
- `hreflang` links when localized versions exist
- `x-default` pointing to the English/root URL when useful
- Sitemap inclusion

Recommended schema types:

- Article
- FAQPage
- BreadcrumbList
- SoftwareApplication where appropriate and truthful

## Standard Page Pattern

Use this sequence for most SEO/AEO-focused pages:

1. H1 that names the decision or question.
2. Direct answer block of roughly 40-70 words.
3. Recommendation, decision table, or shortlist.
4. Supporting explanation and trade-offs.
5. Agent-readiness notes where relevant.
6. GDPR/EU considerations where relevant.
7. Related follow-up questions.
8. Sources, review date, and disclosure.
9. Internal links to supporting pages.

## Content Principles

- Capture existing search demand, then differentiate with the European SMB lens.
- Do not publish neutral catalog pages without recommendations.
- Do not let affiliate status influence ranking.
- Prefer fewer pages with strong judgment over many thin pages.
- Keep data reusable across pages.
- Keep English URLs unprefixed; use language prefixes only for non-default languages.
