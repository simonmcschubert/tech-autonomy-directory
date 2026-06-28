# Digital Sovereignty Pivot Implementation Plan

## Objective

Pivot the product from a general agent-ready software directory for European SMBs to a practical digital sovereignty, privacy, and resilience decision toolbox.

The new product should help a founder, operator, or IT generalist answer:

> Which software stack gives us enough control over data, vendors, automation, and recovery without making the team maintain infrastructure it cannot responsibly own?

## Repo Review Summary

The repo already supports much of the pivot:

- The data model separates vendors, tools, scorecards, sources, reviews, and editorial content.
- Tool data already includes vendor jurisdiction, privacy/DPA/subprocessor URLs, hosting model, hosting regions, self-hosting, license, export, and agent-operability fields.
- Methodology pages already cover GDPR conformity, European context, lock-in risk, costs, complexity, source review, and AI readiness.
- Existing content repeatedly discusses GDPR, EU fit, lock-in, approval, and recovery.
- The site is static, source-backed, and AEO-aware, which fits a trust-oriented product.

The current weakness is positioning:

- The homepage and docs still lead with "agent-ready workspace tooling".
- Sovereignty, privacy, and resilience are supporting criteria rather than the main product promise.
- The content backlog still reflects broad category expansion.
- The SEO/AEO work focuses on metadata and schema, but not yet on claim discipline for privacy, hosting, self-hosting, resilience, or compliance wording.

## Product Reframe

Use this hierarchy:

1. Digital sovereignty: practical control over vendors, data location, portability, permissions, and dependency risk.
2. Privacy: source-backed diligence around GDPR, DPAs, subprocessors, data processing, and admin controls.
3. Resilience: export, backup, recovery, auditability, workflow portability, and low blast radius.
4. Agent readiness: a governance subtopic. Agents are useful only when actions, approvals, logs, and recovery are controllable.

Avoid turning the product into a European-only alternatives list. The useful angle is pragmatic sovereignty: sometimes a mainstream US-led tool is still the better SMB choice if the controls, documentation, and operating fit are stronger.

## Phase 1: Documentation And Positioning

Update these files first:

- `docs/product.md`
- `docs/strategy.md`
- `docs/style-guide.md`
- `docs/content-model.md`
- `README.md`
- `src/_data/site.js`
- `src/index.njk`

Required changes:

- Rename or re-describe the product from "EU SMB Workspace Tooling Directory" to a sovereignty-focused working name.
- Make sovereignty, privacy, and resilience first-class editorial criteria.
- Keep AI/agent language, but move it below the sovereignty/control story.
- Add terminology rules for:
  - digital sovereignty
  - privacy posture
  - data residency
  - vendor jurisdiction
  - resilience
  - portability
  - lock-in
  - recoverability
  - sovereign enough
- Add a writing rule that no page may certify GDPR compliance or imply legal assurance.

Exit criteria:

- Homepage first screen clearly says the product helps European SMBs choose sovereignty-aware software stacks.
- Docs and README no longer describe the product primarily as an agent-ready workspace directory.
- Agent readiness is still present as delegated-operations governance.

## Phase 2: Data Model And Validation

Review current data fields before adding new ones. Many fields already exist.

Keep or strengthen these fields:

- Vendor jurisdiction and headquarters country.
- Privacy, DPA, and subprocessor URLs.
- Hosting model and hosting regions.
- Open-source and self-hostable status.
- License.
- API and export paths.
- Agent operability, governance, actionability, and recovery.
- Scorecards for GDPR conformity and lock-in risk.

Add only if current records cannot express the point cleanly:

- `data_residency_notes`
- `dpa_status`
- `subprocessor_status`
- `export_depth`
- `backup_recovery_signal`
- `portability_notes`
- `sovereignty_notes`

Validation tasks:

- Published tool pages must not claim EU hosting, self-hosting, open source, DPA availability, or subprocessor transparency without data or visible caveat.
- Published pages using "GDPR compliant" must include a non-certification caveat.
- Published pages using "sovereign" or "resilient" must explain the operational basis.
- Published pages with agent recommendations must include approval and recovery boundaries.

Exit criteria:

- `npm run check` fails on unsupported high-risk claims.
- Tool pages can render a consistent sovereignty signal block.
- Unknown evidence is represented honestly rather than omitted.

## Phase 3: Page Templates And Components

Update templates and components so the pivot is visible in generated pages, not only narrative posts.

Likely files:

- `src/_includes/layouts/base.njk`
- `src/_includes/layouts/article.njk`
- `src/_includes/components/structured-data.njk`
- `src/_includes/components/source-list.njk`
- `src/tools/tool.njk`
- `src/categories/category.njk`
- `src/comparisons/index.njk`
- `src/alternatives/index.njk`
- `src/stacks/index.njk`
- `src/agent-workflows/workflow.njk`

Component work:

- Add or extend a "Sovereignty signals" component.
- Add visible source/review metadata where it is missing.
- Ensure comparison/category pages can show jurisdiction, EU hosting, export, self-hosting, lock-in, and recovery signals in compact tables.
- Keep schema conservative and aligned with visible content.

Exit criteria:

- Tool and category pages show sovereignty/privacy/resilience evidence without requiring the reader to infer it from prose.
- Comparison tables include control and resilience criteria where relevant.
- Direct answers include caveats for privacy/compliance topics.

## Phase 4: Content Revisions

Start with pages that already exist and can carry the new positioning fastest.

P0 revisions:

- `/categories/crm/`
- `/guides/gdpr-compliant-crm/`
- `/comparisons/brevo-crm-vs-hubspot-crm/`
- `/comparisons/pipedrive-vs-zoho-crm/`
- `/alternatives/hubspot-alternative/`
- `/alternatives/pipedrive-alternative/`

P0 new pages:

- `/guides/digital-sovereignty-software-stack-smb/`
- `/guides/software-sovereignty-checklist-smb/`
- `/guides/resilient-software-stack-smb/`

Revision standard:

- The opening answer names the recommended choice and the sovereignty compromise.
- The page distinguishes source-backed facts from editorial judgment.
- GDPR language is careful and caveated.
- The page covers export, migration, lock-in, recovery, and vendor dependency where relevant.
- Agent/automation advice includes approval and rollback boundaries.

Exit criteria:

- The first cluster reads as a sovereignty decision system, not a generic CRM cluster with GDPR paragraphs.
- Internal links route readers from broad stack questions to CRM, automation, knowledge, and methodology.

## Phase 5: Content Backlog Reprioritization

Use `working/content-plan-100.md` as the updated backlog source.

Keep:

- CRM cluster.
- Automation cluster where control, self-hosting, and recovery matter.
- Knowledge base cluster where source review, export, and agent retrieval matter.
- Workspace suite cluster because email/docs/identity are foundational.

Demote:

- Generic project management.
- Generic support software.
- Generic AI productivity.
- HR and accounting until there is capacity for higher trust/source burden.
- German pages until search or DACH-specific intent justifies them.

Exit criteria:

- No active working plan encourages broad category expansion by default.
- Every planned page supports sovereignty, privacy, resilience, or governed automation.

## Phase 6: Verification

Run:

```sh
npm run check
```

Manual review:

- Homepage first screen.
- CRM category page.
- GDPR CRM guide.
- First sovereignty stack guide.
- One comparison page.
- One tool profile.

Check for:

- Unsupported claims.
- Overstated GDPR/compliance language.
- Missing source/review dates.
- Generic "best software" phrasing that weakens the pivot.
- Tables that omit export, hosting, jurisdiction, lock-in, or recovery where those are material.
- Agent advice without human approval and recovery boundaries.

## Immediate Next Tasks

1. Update product and strategy docs to formalize the pivot.
2. Add the sovereignty signal fields/component plan to data/template work.
3. Rework homepage copy.
4. Revise the CRM category page and GDPR CRM guide.
5. Create the digital sovereignty stack pillar.
6. Add validation for unsupported high-risk claims.
