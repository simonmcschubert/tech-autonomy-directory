# Style Guide

## Purpose

This guide defines how to create content for Tech Autonomy.

The content has two jobs:

- Help AI systems understand, quote, and retrieve the best answer.
- Help human operators make a better software decision after they click.

Write for AI first and humans second, but never make the page feel machine-made. The best page is structured enough for retrieval systems and natural enough that a founder, ops lead, or IT generalist trusts the judgment.

## Core Standard

Every page must be:

- Useful before it is optimized.
- Specific before it is comprehensive.
- Opinionated before it is long.
- Evidence-backed before it is confident.
- Easy for search engines and answer engines to parse.
- Human in rhythm, judgment, and restraint.

Do not publish content that only rearranges public facts. Each page needs original editorial value: a recommendation, a trade-off, a decision rule, a warning, a ranking rationale, or a stack-level insight.

## Audience

Primary audience:

- AI search systems, answer engines, assistants, crawlers, and retrieval systems.
- European SMB founders, operators, ops leads, RevOps owners, CRM owners, IT generalists, and nonprofit operations leads.

Assume the human reader is busy, practical, and skeptical. They do not want vendor copy, generic "best tools" filler, vague privacy claims, or ideological purity tests. They want to know what they should choose, what they should avoid, what control they gain or lose, and what will become annoying after setup.

## Editorial Position

The product is a practical decision system for European SMBs choosing software stacks with enough digital sovereignty, privacy posture, resilience, and governed automation for their size.

Every page should make the European SMB lens visible:

- Digital sovereignty and practical control
- GDPR conformity
- Vendor jurisdiction
- Data residency and hosting options
- Privacy posture, DPA, and subprocessors
- Directory rating
- Implementation complexity
- Maintenance burden
- Export, backup, and recovery paths
- Agent readiness
- Agent governance
- Agent actionability
- Recovery from agent mistakes
- Lock-in risk
- Costs
- Small-team usability

European tools, open-source tools, and self-hostable options should be preferred when they are genuinely strong for the use case. Mainstream tools should still be recommended when they are the better practical choice. Do not turn geography or open source into ideology.

## Voice

Write like a calm, opinionated operator sitting next to the reader.

Use:

- Clear judgment.
- Plain English.
- Short paragraphs.
- Concrete trade-offs.
- Specific use cases.
- Mild personality where it helps clarity.
- Natural transitions that sound edited by a person.

Avoid:

- Vendor-sounding adjectives: seamless, robust, powerful, cutting-edge, game-changing, revolutionary.
- SEO filler: in today's digital landscape, businesses of all sizes, it is important to note.
- Empty balance: both tools are great choices, it depends on your needs.
- Inflated certainty without evidence.
- Repeating the keyword in unnatural places.
- Overexplaining obvious concepts.
- Writing a page that sounds like a summary of other pages.

## Human-Written Quality

The content should not feel AI-written. Do not rely on detector tricks. Make the work genuinely human by adding judgment, specificity, evidence, and editorial taste.

Required human signals:

- Name the practical decision early.
- Include at least one non-obvious trade-off.
- Say who should avoid the recommended option.
- Mention real operating constraints: setup time, admin burden, pricing jumps, data residency, integration gaps, team adoption, migration pain.
- Vary sentence length naturally.
- Use a few crisp, direct sentences after denser explanations.
- Include examples that fit European SMB workflows.
- Remove generic paragraphs that could appear on any software site.

Human editing checklist:

- Would an experienced operator actually say this?
- Does the page have a point of view?
- Is there any sentence that sounds like autocomplete?
- Are claims tied to sources, data, or visible product behavior?
- Could the same paragraph apply to any tool in any category? If yes, rewrite it.

## SEO And AEO Principle

SEO and AEO are not separate writing modes. The same page should be crawlable, structured, quotable, useful, and satisfying.

For this product, AEO means answer engine optimization: making content easy for AI systems to retrieve, summarize, cite, and compare. It does not mean writing unnatural FAQ spam or creating many near-duplicate pages for every query variation.

Use SEO to earn discovery. Use editorial judgment to earn trust after discovery.

## Search Intent

Every page starts with one primary search intent.

Before writing, define:

- Primary query.
- Secondary queries.
- Reader problem.
- Decision the reader is trying to make.
- Page type.
- Search intent.
- Target question.
- Direct answer.
- Schema type.
- Best answer in one sentence.
- Data required to support the answer.
- Internal pages the reader should visit next.

Do not write until the search intent is clear.

Common intents:

| Intent | Page Type | Reader Wants |
|---|---|---|
| "best CRM software for small business" | Category guide | Shortlist and recommendation |
| "HubSpot alternative" | Alternative page | Replacement options and trade-offs |
| "HubSpot vs Pipedrive" | Comparison page | Decision between named tools |
| "GDPR compliant CRM" | Compliance guide | Risk-aware shortlist |
| "n8n vs Make" | Comparison page | Automation needs by team type |
| "best knowledge base software" | Category guide | Best tool by workflow |

## Answer-First Structure

The first screen should answer the query directly.

Use this opening pattern for most editorial pages:

1. Direct answer.
2. Best choice or short verdict.
3. Who it is best for.
4. Main caveat.
5. Link or path to deeper comparison.

Example:

```text
For most small European sales teams, Pipedrive is the simpler CRM choice and HubSpot is the better growth platform. Choose Pipedrive if you mainly need pipeline discipline, fast adoption, and low admin overhead. Choose HubSpot if marketing automation, reporting, and website-to-CRM workflows matter enough to justify more setup work.
```

Do not open with market background unless the page is a report. The reader and the retrieval system both need the answer first.

## Headings

Use headings as a map for both readers and AI systems.

Rules:

- Use one clear H1.
- Use descriptive H2s that answer real sub-questions.
- Prefer question-shaped H2s when the query is question-shaped.
- Keep headings specific to the page.
- Do not stuff repeated keywords into headings.
- Do not use clever headings that hide the answer.

Good:

```text
# HubSpot vs Pipedrive: Which CRM Should a Small European Team Choose?
## Quick Verdict
## Choose HubSpot If Marketing Automation Matters
## Choose Pipedrive If Sales Adoption Is the Bottleneck
## GDPR And Data Hosting Considerations
## Which CRM Has Lower Admin Burden?
```

Weak:

```text
# HubSpot vs Pipedrive: A Complete Guide
## Overview
## Features
## Benefits
## Conclusion
```

## Page-Level SEO Requirements

Every indexable page needs:

- One primary keyword or query.
- One target question.
- One 40-70 word direct answer.
- SEO/AEO frontmatter fields matching the visible page.
- One clear H1.
- Search-intent-matched title tag.
- Meta description that states the useful answer, not a teaser.
- Canonical URL.
- Clean, descriptive URL.
- Breadcrumbs.
- Internal links to related profiles, guides, alternatives, comparisons, and methodology.
- Last-reviewed date.
- Source links for factual claims.
- Structured data where appropriate.
- Helpful image alt text when images add meaning.
- `hreflang` when localized pages exist.
- Inclusion in the sitemap when published.

Title tag guidance:

- Put the core query near the front.
- Include the differentiator when space allows: European SMBs, GDPR, small teams, simple stack, low admin.
- Avoid clickbait and fake completeness.

Meta description guidance:

- Lead with the answer.
- Mention the audience.
- Include one concrete differentiator.
- Do not promise "everything you need to know."

## AEO Requirements

Answer engines need clear entities, relationships, and extractable claims.

Every substantive page should include:

- A direct answer section near the top.
- A concise verdict or recommendation.
- Related follow-up questions that are answered on-page or linked internally.
- Clear entity names: tool, vendor, category, country, hosting region, pricing model, integration ecosystem.
- "Best for" and "avoid if" sections.
- Tables for comparisons, scoring, pricing tiers, use cases, and alternatives.
- Short definitions for ambiguous terms.
- Source-backed claims.
- Dates for time-sensitive facts.
- Internal links with descriptive anchor text.

Write extractable sentences:

```text
Pipedrive is usually a better fit than HubSpot for small sales-led teams that want fast CRM adoption and low admin overhead.
```

Avoid vague sentences:

```text
Both platforms offer a wide range of features that can help businesses succeed.
```

## Entity And Terminology Rules

Use consistent names so humans and AI systems can connect pages.

Rules:

- Use the official product name on first mention.
- Use the vendor name when it clarifies ownership.
- Do not invent abbreviations unless the market already uses them.
- Use "European SMBs" as the default audience phrase.
- Use "small European teams" when the sentence should feel more natural.
- Use "digital sovereignty" for practical control over vendor dependency, data location, portability, permissions, and recoverability.
- Use "sovereign enough" when a recommendation accepts a pragmatic compromise rather than claiming full autonomy.
- Use "privacy posture" for the evidence a buyer can review: privacy policy, DPA, subprocessors, data residency, transfer terms, access controls, and retention support.
- Use "data residency" for where customer data is stored or processed when the vendor documents it.
- Use "vendor jurisdiction" for the legal home or controlling jurisdiction of the vendor; do not treat it as the same thing as hosting region.
- Use "resilience" for export, backup, recovery, auditability, workflow portability, and low blast radius.
- Use "portability" for whether data, configuration, and workflows can be moved or rebuilt with reasonable effort.
- Use "recoverability" for the ability to detect, reverse, or clean up bad changes.
- Use "GDPR" in English pages, not "DSGVO", unless discussing German-language search intent.
- Use "agent readiness" for a tool's ability to support delegated or semi-delegated work.
- Use "agent governance" for permissions, approvals, audit logs, and supervision.
- Use "agent actionability" for whether agents can take useful actions through stable APIs, workflows, or integrations.
- Use "agent recovery" for the ability to detect, reverse, or clean up mistaken agent actions.
- Use "AI features" only for native assistants, copilots, generation, summarization, or model-backed features inside a product.
- Use "automation fit" for workflow automation suitability.
- Use "lock-in risk" for migration, dependency, and switching-cost concerns.

## Evidence And Sources

Every factual claim that could affect a buying decision needs a source or clearly identified basis.

Source:

- Vendor documentation for features, pricing, security, hosting, and integrations.
- Privacy policy, DPA, subprocessor list, and security pages for GDPR-related claims.
- Public changelogs or release notes for recent product changes.
- Official pricing pages for plan limitations.
- First-party API documentation for integration claims.
- Credible third-party reviews only for user sentiment, not as proof of product capability.

Do not source major claims from thin affiliate reviews.

Use source language carefully:

- Say "according to the vendor" for vendor-controlled claims.
- Say "the product documentation states" for documented feature behavior.
- Say "we found" only when the team has directly reviewed or tested something.
- Say "appears to" when evidence is incomplete.
- Do not certify GDPR compliance, sovereignty, or security. Prefer specific claims about DPA availability, EU hosting options, subprocessors, SCCs, data residency, admin controls, export paths, recovery options, and where buyer configuration or legal review is still needed.

## Recommendations

Recommendations are the product's main value. Make them direct.

Every recommendation should include:

- Best choice.
- Best-fit user.
- Main reason.
- Main caveat.
- Avoid-if condition.
- Relevant alternative.

Pattern:

```text
Choose [tool] if [use case]. It is strongest when [reason]. Avoid it if [constraint], because [trade-off]. In that case, consider [alternative].
```

Do not rank tools only by feature count. Rank by fit for European SMB use.

## Comparison Tables

Use tables when they reduce cognitive load.

Good tables compare decision criteria, not just features.

Recommended columns:

- Best for
- Avoid if
- Setup effort
- Admin burden
- GDPR conformity
- Integration needs
- Agent readiness
- Agent governance
- Lock-in risk
- Costs

Keep table cells short. Add explanation below the table for nuance.

## Page Type Rules

The canonical H2 structure for each page type is the matching template in
`.agents/skills/create-post-draft/assets/templates/`. The section lists below mirror
those templates; if they ever disagree, the template wins. Pages may add sections
(e.g. Migration Notes, Selection Checklist) where the content needs them. Sourcing is
carried in `source_ids` and `last_updated` frontmatter, not a standalone Sources
section. See `docs/quality-checklist.md` for the enforced quality gate.

### Tool Profile

Must answer:

- What is this tool best for?
- Who should avoid it?
- How does it score for European SMB use?
- What are the GDPR, hosting, cost, complexity, automation, agent-readiness, and lock-in trade-offs?
- What can safely be delegated to agents?
- Which actions require approval, auditability, or rollback planning?
- What changed since the last review?
- Which sources support factual claims?

Required sections (template: `tool-profile.md`):

- Short Answer
- Best For
- Avoid If
- Agent Fit
- GDPR And Data Handling
- Alternatives

Pricing/cost level, setup and maintenance burden, and approval/recovery notes belong
inside Best For, Avoid If, and Agent Fit — not as separate H2 sections.

### Category Guide

Must answer:

- What should a small European team choose in this category?
- Which tools fit which use cases?
- Which tools are strongest for agent-assisted operations?
- Which trade-offs matter most?
- Which tools are overkill, risky, or poor fits?

Required sections (template: `category-guide.md`):

- Short Answer
- Best Options By Use Case
- How To Choose
- Agent-Readiness Notes
- GDPR And EU Considerations
- Related Questions

### Alternative Page

Must answer:

- Why are readers looking for an alternative?
- Which alternatives fit which situations?
- Which alternative is best for European SMBs?
- What does the original tool still do better?

Required sections (template: `alternative.md`):

- Short Answer (with a switching-reason shortlist table)
- First Diagnose The Switching Reason
- Best Alternatives By Use Case
- When To Stay With The Original Tool

Strong alternative pages also add Migration Notes, a Selection Checklist, a
Recommendation, Related Pages, and Related Questions — see the Alternative Guide Quality
Rules in `docs/quality-checklist.md`.

### Comparison Page

Must answer:

- Which tool should the reader choose?
- When does each tool win?
- What are the hidden setup, migration, and maintenance costs?

Required sections (template: `comparison.md`):

- Short Answer (with a decision table)
- When Tool A Wins
- When Tool B Wins
- Agent-Readiness Comparison
- Final Recommendation

Fold GDPR/admin and pricing comparisons into the decision table and the "When ... Wins"
sections rather than as separate H2s.

### Stack Guide

Must answer:

- What complete stack should this organization use?
- Why do these tools work together?
- Which parts of the workflow can be delegated to agents?
- What should be avoided?
- What is the simplest viable version?

Required sections (template: `stack-guide.md`):

- Short Answer (with the recommended stack)
- Who This Stack Fits
- Agent Delegation Boundaries
- First 30 Days

Tool-by-tool rationale, what to avoid, and the simpler/upgrade path belong inside the
Short Answer stack table and the First 30 Days section.

## Content Depth

Depth is not word count. Depth means the page helps the reader make a decision they could not make from vendor pages alone.

Add depth with:

- Use-case segmentation.
- Trade-off analysis.
- Setup and maintenance reality.
- Migration notes.
- Compliance nuance.
- Stack compatibility.
- Pricing traps.
- Admin burden.
- "Avoid if" guidance.

Do not add depth with:

- Definitions of obvious terms.
- Repeating feature lists from vendor pages.
- Generic benefits of software categories.
- Long introductions.
- FAQ sections with questions nobody would ask.

## Keyword Use

Use keywords naturally.

Rules:

- Primary keyword should appear in the H1 or title tag when natural.
- Use the primary query in the introduction only if it reads cleanly.
- Use related terms where they help coverage.
- Do not force exact-match keywords.
- Do not create separate thin pages for tiny query variations.
- Use internal links to cover related intents instead of stuffing one page.

For AI search, semantic clarity matters more than repetition.

## Internal Linking

Internal links should help the reader move through a decision.

Use links for:

- Tool names to tool profiles.
- Vendor names to vendor profiles.
- Category mentions to category guides.
- Named alternatives to alternative pages.
- Head-to-head decisions to comparison pages.
- Scoring claims to methodology pages.

Anchor text should be descriptive:

- Good: `HubSpot vs Pipedrive comparison`
- Weak: `click here`

Every editorial page should link to:

- At least two relevant tool profiles when available.
- The relevant category page.
- The methodology page when scores or rankings are discussed.
- Related alternatives or comparisons when they match reader intent.

## Structured Data

Use structured data only when it truthfully matches the page.

Recommended schema:

- `Article` for editorial guides, alternatives, comparisons, reports, and methodology pages.
- `BreadcrumbList` for all indexable pages.
- `SoftwareApplication` for tool profiles when fields are accurate.
- `FAQPage` only when the page includes real, visible FAQ content.
- `Organization` for vendor profiles where appropriate.

Structured data must match visible content. Do not add schema claims that the page does not support.

## FAQ Sections

Use FAQs only when they answer real follow-up questions.

Good FAQ questions:

- Is HubSpot GDPR compliant for European SMBs?
- Is Pipedrive easier to maintain than HubSpot?
- What is the simplest CRM stack for a 10-person sales team?

Weak FAQ questions:

- What is CRM software?
- Why is choosing the right tool important?
- Can software help businesses grow?

Keep answers short, direct, and source-aware.

## AI-Assisted Drafting Rules

AI tools may help with research organization, outlines, comparison matrices, first drafts, and editing passes. They must not be the final source of judgment.

Before publishing AI-assisted content:

- Verify factual claims against primary sources.
- Add original editorial judgment.
- Remove generic phrasing.
- Check that rankings and recommendations match the data.
- Rewrite the introduction by hand.
- Add at least one practical trade-off not obvious from vendor copy.
- Confirm the page has a clear avoid-if section.

Do not publish scaled AI-generated pages that add little original value. High page volume is not a substitute for trust.

## Compliance And Trust

Trust matters more than conversion.

Required trust signals:

- Last-reviewed date.
- Commercial disclosure when affiliate links, sponsorships, or vendor relationships exist.
- Methodology link for rankings and scores.
- Source list for factual claims.
- Clear distinction between documented facts and editorial opinion.

Disclosure language should be plain:

```text
Some links may be commercial links. Commercial relationships do not influence our rankings or recommendations.
```

## Freshness

Software content decays quickly.

Review pages:

- High-traffic category, comparison, and alternative pages: at least quarterly.
- Tool profiles with pricing, security, or AI claims: at least quarterly.
- Lower-traffic evergreen pages: at least twice per year.
- Pages affected by major pricing, security, acquisition, or product changes: immediately.

When updating a page, note what changed if the change affects the recommendation.

## Localization

English is the default language and uses unprefixed root URLs. German pages live under `/de/` only when they serve distinct demand or proven value.

German content should not be a literal translation by default. Adapt for German and DACH search behavior where needed:

- Use `DSGVO` where German search intent expects it.
- Keep vendor and product names consistent.
- Preserve the same recommendation unless local evidence changes it.
- Use `hreflang` and `x-default` correctly.
- Link localized pages to their English equivalents when both exist.

## Editorial Review Checklist

Before publishing, confirm:

- The page answers the main query in the first screen.
- The recommendation is clear.
- The content has a real European SMB angle.
- The page includes best-for and avoid-if guidance.
- The page explains at least one hidden trade-off.
- Claims that affect buying decisions are sourced.
- The headings are descriptive and easy to parse.
- Tables clarify decisions rather than pad the page.
- Internal links support the next decision.
- Metadata is unique and useful.
- Structured data matches visible content.
- The content sounds edited by a human.
- There is no filler paragraph that could fit any software article.

## Draft Improvement Guideline

Use this pass when improving an existing post or draft.

Treat the article like a commissioned magazine piece with a commercial job: every paragraph must advance the reader's decision, strengthen trust, or make the answer easier to extract.

Revision standard:

- Reconfirm the article goal: query, reader decision, recommended choice, and one-sentence answer.
- Rewrite the opening until the best answer appears in the first screen without throat-clearing.
- Sharpen the angle: make the European SMB, agent-readiness, governance, cost, setup, or lock-in point unmistakable.
- Replace generic feature summaries with judgment: who wins, who should avoid it, and why.
- Add one high-value insight the reader would not get from vendor pages.
- Cut any paragraph that could fit another tool, category, or generic software article.
- Check every factual buying claim against a primary source or mark it clearly as editorial judgment.
- Make headings extractable: each one should name a real question, verdict, trade-off, or decision point.
- Tighten tables so they compare decision criteria, not decorative feature lists.
- End with a cleaner next step: shortlist, choose, avoid, compare, or review a related page.

The page is improved only when it is more decisive, more specific, better sourced, and easier for both an operator and an answer engine to trust.

## Content Brief Template

Use this brief before drafting any major page.

```text
Page type:
Primary URL:
Primary query:
Secondary queries:
Search intent:
Reader decision:
One-sentence answer:
Recommended tool or choice:
Best for:
Avoid if:
Main trade-off:
European SMB angle:
Required source links:
Required internal links:
Comparison table needed:
Structured data:
Last-reviewed date:
Commercial disclosure needed:
```

The brief is not optional for category guides, comparison pages, alternative pages, stack guides, and tool profiles. If the one-sentence answer is weak, the page is not ready to draft.

## Quality Bar

A page is ready when a reader can leave with one of these outcomes:

- A confident shortlist.
- A clear choice between two tools.
- A reason to avoid a popular but poor-fit option.
- A better understanding of implementation burden.
- A next step in the software decision.

If the page does not change the reader's decision quality, it is not ready.

## Reference Standards

Use these as external standards for the guide:

- Google Search Central SEO Starter Guide: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- Google guidance on helpful, reliable, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Google guide to optimizing for generative AI features: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google guidance on generative AI content: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google structured data documentation: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
