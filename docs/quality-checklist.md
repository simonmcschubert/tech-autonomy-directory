# Directory Content Quality Checklist

Shared enforced bar for both the `create-post-draft` and `revise-directory-post` skills.
This is the single source of truth for the quality gate. The page-type **structure**
lives in the templates under `.agents/skills/create-post-draft/assets/templates/`; the
**editorial contract** lives in `docs/style-guide.md` and `docs/content-model.md`. This
file defines what a page must prove before it is considered done.

## Writing Rules

- Start with the answer, not the background.
- Write for a busy European SMB operator, not a generic software buyer.
- Prefer specific, decisive recommendations over balanced filler.
- Do not certify GDPR compliance, legal suitability, security, sovereignty, or resilience. Describe concrete evidence and diligence needs instead.
- Use "sovereign enough" for practical recommendations. Do not make sovereignty ideological or absolute.
- Treat privacy posture as evidence-backed diligence: DPA, subprocessors, hosting/data residency, jurisdiction, source date, and review date.
- Do not treat native AI features as agent readiness. Agent readiness depends on data quality, action surfaces, approval boundaries, auditability, and recovery.
- Keep factual buying claims source-backed or clearly framed as editorial judgment.
- Keep affiliate or commercial language separate from editorial scoring.
- Do not recycle the same sentence across pages. Boilerplate must be grounded in tool-specific detail.
- Cut any paragraph that could fit another tool, category, or generic software article.

## Tool Profile Enforcement

### Agent Fit section — all four elements, not one recycled sentence

1. **Delegatable actions** — at least two specific actions for this tool (e.g. "create a deal when a form is submitted", "update contact tags from enrichment data").
2. **Approval triggers** — at least one explicit trigger that must route to a human, specific to this tool (e.g. "any automated reply to a customer", "merging or deleting contact records").
3. **Audit and recovery** — what an operator checks after a bad agent run, specifically for this tool.
4. **Agent readiness verdict** — one sentence: is the tool's API/action surface strong, adequate, or limited for agent use.

Reject generic phrases like "keep customer-facing steps under human approval" in isolation — filler unless grounded in this tool's real action surface.

### GDPR And Data Handling section — all five points

- **Vendor HQ country/jurisdiction** (e.g. US, French, Estonian).
- **EU data region** — available / not available / confirm on plan (not a bare "to confirm").
- **DPA** — publicly available, on request, or not found.
- **Subprocessor list** — public / not public / confirm.
- **One diligence action** — the single most important thing to verify for this tool before signing.

One sentence is not enough. Do not write "it is a US vendor" and stop.

### Pricing signal — in `## Best For` or `## Avoid If`

- Pricing model: per seat / per operation / per resolution / freemium / flat rate.
- Relative cost tier: affordable / mid-range / premium / scales steeply with usage.
- At least one specific signal: a plan name, a pricing threshold, or a known cost cliff.

### Setup burden and lock-in — in `## Avoid If` or `## Agent Fit`

- Setup burden: quick start / needs admin / requires dedicated ownership.
- Lock-in signal: export format (CSV, API), portability of workflow configs, migration difficulty.

## Sovereignty And Resilience Requirements

Every category guide, comparison, alternative, stack guide, and methodology page must make the practical control trade-off visible where relevant:

- Vendor jurisdiction and EU presence are signals, not automatic recommendations.
- Data residency is not the same as vendor jurisdiction; explain the difference when it matters.
- Self-hosting and open source are control options with maintenance, upgrade, backup, and security ownership costs.
- Export, migration, backup, auditability, rollback, and recovery paths are buying criteria.
- Agent advice must name approval boundaries, logs, rollback, and the blast radius of a bad run.
- Avoid absolute claims ("sovereign", "secure", "GDPR-compliant", "resilient") unless the exact wording is sourced and caveated.

## Alternative Guide Quality Rules

- Each shortlisted alternative must mention its pricing tier or relative cost, not just a name and a one-liner.
- Each shortlisted alternative should note agent readiness where it differs from the source tool.
- Migration Notes must estimate difficulty ("straightforward CSV export" vs "complex if custom modules are in use").
- The Selection Checklist must name at least one question specific to the source tool's typical migration challenges.

## Final Quality Gate

A page is done only when all of these are true:

- **Direct answer** — the first screen answers the target question directly (40–70 words where the page type expects it), specific to this page.
- **Point of view** — a clear, decisive recommendation, not a balanced summary; specific enough to change a buyer's shortlist or next step.
- **European SMB lens** — visible and practical (setup, admin, cost, GDPR, agent governance, recovery, lock-in).
- **Agent readiness** — treated as data/action/approval/audit/recovery, never confused with native AI features.
- **Best-for and avoid-if** — present where relevant.
- **Hidden trade-off** — at least one non-obvious insight a reader would not get from vendor pages.
- **Evidence** — factual buying claims are sourced (`source_ids` exist in `src/_data/sources/`) or clearly framed as editorial judgment.
- **Structure** — all required H2 sections from the template are present and non-empty. A stub is not a draft.
- **Headings** — each names a real question, verdict, trade-off, or decision point.
- **Tables** — compare decision criteria rather than padding the page.
- **Internal links** — point to existing routes and support the next decision.
- **Keyword ownership** — route and `seo.primary_query` are registered in `docs/seo-keyword-map.md` and do not conflict with another planned or live page. `primary_query` reflects what a real buyer searches (with context like "for small business", "vs alternative", "pricing 2026"), not just "Tool Name review".
- **Frontmatter agreement** — `content_type`, `layout`, `eyebrow`, and `entity_id`/`source_tool_id` are correct for the type, and `seo.*`/`aeo.*` match the visible article.
- **Structured data** — matches visible content.
- **Human voice** — reads as edited by a human, with no generic SEO filler.
