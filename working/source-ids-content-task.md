# Source IDs For Existing And Future Content

## Purpose

Every sovereignty, privacy, resilience, automation, comparison, alternative, and stack page should make factual buying claims traceable to source records.

The site now supports article-level `source_ids` in frontmatter. When present, `layouts/article.njk` renders a visible source list from `src/_data/sources/`, and `scripts/validate-data.js` validates that every referenced source ID exists.

This task tracks the remaining editorial source-ID work before and during new content creation.

## Rule

Add `source_ids` whenever a page makes changeable factual claims about:

- vendor jurisdiction or headquarters
- EU presence, EU hosting, or data residency
- DPA availability or subprocessor lists
- open-source license, self-hosting, or cloud/self-hosted feature differences
- pricing, plan thresholds, usage limits, or cost cliffs
- export formats, API access, migration, backup, recovery, or audit logs
- security, compliance, privacy, AI, or agent-operability claims
- market-position claims such as adoption, ecosystem size, or product category fit

Do not add `source_ids` for purely editorial judgment if the page clearly labels the judgment and does not imply a factual vendor claim.

## Existing Content Backfill — ✅ Complete (verified 2026-07-01)

All items below now carry `source_ids` in frontmatter. Kept as a record of what the contract was applied to; no further action needed here.

| Priority | Route | Reason |
|---|---|---|
| P0 | `/guides/gdpr-compliant-crm/` | Highest legal/privacy sensitivity; claims need DPA, subprocessors, data residency, export, and automation caveats. |
| P0 | `/categories/crm/` | Main hub; tool shortlist claims should point to current vendor/source records. |
| P0 | `/guides/digital-sovereignty-software-stack-smb/` | Primary pillar; sovereignty definitions and stack recommendations need durable support. |
| P0 | `/guides/software-sovereignty-checklist-smb/` | Reusable diligence checklist; should model the source contract future pages follow. |
| P0 | `/guides/resilient-software-stack-smb/` | Recovery/export/backup recommendations should cite source records or stay framed as checklist guidance. |
| P1 | `/comparisons/brevo-crm-vs-hubspot-crm/` | Sovereignty/privacy trade-off comparison. |
| P1 | `/comparisons/pipedrive-vs-zoho-crm/` | Governance/recovery comparison. |
| P1 | `/comparisons/hubspot-vs-pipedrive/` | Suite lock-in and data centralization claims. |
| P1 | `/comparisons/pipedrive-vs-monday-crm/` | Workflow/governance trade-off claims. |
| P1 | `/comparisons/zoho-crm-vs-hubspot-crm/` | Cost/admin/lock-in comparison. |
| P1 | `/alternatives/hubspot-alternative/` | Switching claims around lock-in, privacy burden, and alternatives. |
| P1 | `/alternatives/pipedrive-alternative/` | Switching claims around control, workflow needs, and alternatives. |
| P2 | `/stacks/service-business-crm-automation/` | Stack recommendations and automation/recovery guidance. |

Tool pages already render sources through review records and scorecards. Add article `source_ids` to tool profile markdown only if the editorial body makes extra factual claims not covered by the review source records.

## First Sprint Source Prep — ✅ Complete (verified 2026-07-01)

All six sprint pages below are live and carry `source_ids` (the automation-cluster pages picked up multi-tool source sets, e.g. `/comparisons/n8n-vs-make/` cites n8n, Make, EU GDPR, and EDPB SME sources).

| Route | Source IDs Needed Before Drafting |
|---|---|
| `/guides/software-sovereignty-score/` | Methodology/source-review records plus representative source records for jurisdiction, DPA/subprocessors, hosting/data residency, self-hosting/open-source, export, backup/recovery, and auditability claims. |
| `/guides/data-residency-vs-vendor-jurisdiction/` | Sources explaining data residency, processor/subprocessor responsibility, international transfer diligence, and vendor jurisdiction. |
| `/guides/vendor-diligence-checklist-european-smb/` | Sources for DPA, subprocessors, data residency, export, security/privacy documentation, and procurement/diligence checklist claims. |
| `/guides/crm-data-export-migration-checklist/` | CRM vendor export/help sources for live CRM tools plus general backup/migration guidance where used. |
| `/categories/automation/` | n8n, Make, Zapier, and Activepieces source records covering hosting, self-hosting, license, export/API, logs, approvals, pricing, and recovery limitations. |
| `/comparisons/n8n-vs-make/` | n8n and Make source records for cloud/self-hosting, license, hosting/data residency, pricing, workflow portability, API/webhook surfaces, logs, and maintenance burden. |

## Remaining Gap — Tool Profiles Missing `source_ids` — ✅ Fixed 2026-07-01

The automation and knowledge-base clusters shipped comparisons and category hubs with full `source_ids`, but 4 tool profiles in those same clusters went live without them even though sibling profiles (e.g. `node-red`, `slite`, `microsoft-365`) have them. Source records already existed for all four (`src/_data/sources/provider-sites/{n8n,activepieces,nuclino,google-workspace}-overview-2026-06.yaml`) — this was a frontmatter wiring gap, not missing research. Added `source_ids` to `/tools/n8n/`, `/tools/activepieces/`, `/tools/nuclino/`, `/tools/google-workspace/`.

## Future Content Contract

For every new content page:

1. Register the route and `seo.primary_query` in `docs/seo-keyword-map.md`.
2. Identify factual claims before drafting.
3. Reuse existing source IDs from `src/_data/sources/` when they support the exact claim.
4. Create new source records before publishing if the existing records do not support the claim.
5. Add `source_ids` to frontmatter.
6. Keep claims caveated when the source is plan-specific, time-sensitive, or incomplete.
7. Run `npm run check`.

## Acceptance Criteria

- All live P0/P1 editorial pages with factual buying claims include `source_ids`.
- New pages in the active sprint include `source_ids` before status changes to `online`.
- `npm run check` passes after every source-ID backfill.
- Visible source lists do not replace caveats; pages still avoid certifying GDPR compliance, sovereignty, security, or resilience.
