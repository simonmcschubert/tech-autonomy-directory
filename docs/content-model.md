# Content Model

## Purpose

The content model defines publishable page types. It should stay separate from the data model: data entities describe tools and evaluations; content pages package that data for reader intent and search demand.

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

- What is this tool best for?
- Who should avoid it?
- How does it score for European SMB use?
- What are the GDPR, hosting, cost, complexity, automation, agent-readiness, and lock-in trade-offs?
- What can safely be delegated to an agent in this tool?
- Which actions need human approval, auditability, or rollback planning?
- When was it last reviewed?
- Which sources support factual claims?

### Category Guide

Must answer:

- What should a small European team choose in this category?
- Which tools are best for which use cases?
- Which tools are best for agent-assisted operations?
- What trade-offs matter most in this category?
- Which tools are overkill, risky, or poor fits?

### Alternative Page

Must answer:

- Why are readers looking for an alternative?
- Which alternatives fit which situations?
- Which alternative is best for European SMBs?
- What does the original tool still do better?

### Comparison Page

Must answer:

- Which tool should a reader choose, and when?
- How do the tools compare by use case, not only by features?
- What are the hidden switching, setup, maintenance, or agent-governance costs?

### Stack Guide

Must answer:

- What complete stack should this organization use?
- Why do the tools work together?
- Which parts of the workflow can be delegated to agents?
- What should be avoided?
- What is the simplest viable version of the stack?

### Agent Workflow Guide

Must answer:

- What job should the agent help with?
- Which tools provide the required data, events, and action surfaces?
- What should the agent be allowed to do automatically?
- What should require human approval?
- What can go wrong, and how can the team recover?
- Which sources support claims about APIs, permissions, logs, integrations, and data handling?

## Editorial Requirements

Every guide, comparison, alternative, and stack page should include:

- Answer-first introduction
- Clear recommendation
- Comparison table where useful
- "Best for" and "avoid if" sections
- Agent delegation notes where relevant
- Internal links to relevant tool profiles
- Visible last-reviewed date
- Source links for factual claims
- Commercial disclosure where relevant

## SEO/AEO Requirements

Pages should be easy for search engines and answer engines to parse:

- One clear H1
- Question-shaped H2/H3 sections
- Short paragraphs
- Tables for comparisons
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

## Content Principles

- Capture existing search demand, then differentiate with the European SMB lens.
- Do not publish neutral catalog pages without recommendations.
- Do not let affiliate status influence ranking.
- Prefer fewer pages with strong judgment over many thin pages.
- Keep data reusable across pages.
- Keep English URLs unprefixed; use language prefixes only for non-default languages.
