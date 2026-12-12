# Tool-Drafting Spec (for subagents)

You are creating ONE complete tool entry for a European-SMB software directory
(11ty static site). A complete entry is **6 files**. Follow this spec exactly —
a strict validator (`scripts/validate-data.js`) will reject schema errors.

## Before you start
1. Read the exemplar fileset for `seafile` and copy its shape exactly:
   - `src/_data/tools/seafile.yaml`
   - `src/_data/scorecards/seafile-eu-smb.yaml`
   - `src/_data/vendors/seafile.yaml`
   - `src/_data/reviews/seafile-2026-06.yaml`
   - `src/_data/sources/provider-sites/seafile-overview-2026-06.yaml`
   - `src/content/tools/seafile.md`
2. Confirm your tool's files do NOT already exist (`ls src/_data/tools/<slug>.yaml`). If any exist, STOP and report — do not overwrite.
3. Research the tool with WebSearch/WebFetch on the vendor's own site and docs
   (homepage, pricing, privacy policy, DPA, security/trust page, API docs,
   licensing). Prefer first-party sources.

## The single most important rule: DO NOT FABRICATE
Every factual claim (jurisdiction, HQ country, EU presence, DPA/subprocessor
status, hosting regions, pricing, license, export, API/agent surfaces, adoption)
must be grounded in what you actually found. If you cannot verify something, use
the honest "unknown"/"not_found"/`null` values below — never guess a DPA URL, a
price, or a jurisdiction. It is correct and expected for some fields to be
`unknown`. Do NOT certify GDPR compliance, security, or sovereignty anywhere.

## File 1 — `src/_data/tools/<slug>.yaml`
Fields (match seafile). `id: tool_<slug_underscored>`, `vendor_id: vendor_<slug_underscored>`.
- `status: active`, `published: true`
- `primary_category_id:` (given to you), `secondary_category_ids: []`
- `license:` MUST be one of the allowed SPDX values or `proprietary`. Allowed set includes: proprietary, MIT, Apache-2.0, GPL-2.0-only, GPL-2.0-or-later, GPL-3.0-only, GPL-3.0-or-later, LGPL-2.1-only, LGPL-2.1-or-later, LGPL-3.0-only, LGPL-3.0-or-later, AGPL-3.0-only, AGPL-3.0-or-later, BSD-2-Clause, BSD-3-Clause, 0BSD, ISC, MPL-2.0, OSL-3.0, EPL-2.0, EUPL-1.2, CDDL-1.0/1.1, Artistic-2.0, Zlib, Unlicense, CC0-1.0. If the real license is not in this list, use the closest correct SPDX id from it, or `proprietary`.
- `launch_year:` four-digit integer or `unknown`.
- `non_profit_discount:` `{ available: true|false|"partial"|"unknown", details: <string or null>, source_id: <your source id or null> }`
- `adoption:` `{ signal: one of unknown|niche|growing|established|mainstream|enterprise_standard, claimed_customer_count: <positive integer or null>, source_id: <your source id>, notes: <string> }`
- `hosting_model:` list from `cloud`, `on_premise` (use real options).
- `hosting_regions:` list, e.g. `eu_only`, `eu_optional`, `us_only`, `global`, `self_hosted` — use what fits; free-form-ish but keep it simple and honest.
- `open_source: true|false`, `self_hostable: true|false`
- `target_customer_size: { min_employees: 1, max_employees: <n> }`
- `integrations: { api: true|false|"partial", webhooks: ..., zapier: ..., make: ..., n8n: ... }`
- `data_export: { csv: true|false, api: true|false, notes: <string> }`
- `sovereignty:`
  - `data_residency_notes:` string
  - `dpa_status:` one of `public|on_request|not_found|unknown`
  - `subprocessor_status:` one of `public|on_request|partial|not_found|unknown`
  - `export_depth:` one of `none|basic|standard|strong|unknown`
  - `backup_recovery_signal:` one of `none|weak|partial|strong|unknown`
  - `portability_notes:` string
  - `sovereignty_notes:` string (name the vendor jurisdiction reality; do not certify)
- `agent_operability:` ALL 11 fields required, each one of `true|false|"unknown"|"none"|"weak"|"partial"|"strong"`: `api_quality, webhook_support, oauth_support, granular_permissions, audit_logs, sandbox_environment, bulk_actions, reversible_actions, structured_data_quality, natural_language_interface, mcp_support`. Plus `automation_surfaces:` a NON-EMPTY list from: actions, agent_bots, agents, ansible, api, apps_engine, bots, browser_only, cli, config_as_code, database, events_api, git, graph_connectors, iframe_api, make, mcp, n8n, native_workflows, plugins, rest_api, slash_commands, ssh, terraform, webdav, webhooks, zapier.

## File 2 — `src/_data/vendors/<slug>.yaml`
`id: vendor_<slug_underscored>`, `name:` (legal/company name), `website_url:`,
`jurisdiction:` (string describing the controlling entity + country + who is
controller when self-hosted), `headquarters_country:` (ISO-2, e.g. CH, DE, US,
LT, ES, BE, or `unknown`), `eu_presence: true|false`, `privacy_url:` (or null),
`dpa_url:` (real URL or null), `subprocessor_url:` (real URL or null).

## File 3 — `src/_data/sources/provider-sites/<slug>-overview-2026-07.yaml`
`id: source_<slug_underscored>_overview_2026_07`, `source_type: vendor_documentation`,
`title:`, `url:` (vendor homepage/docs), `publisher:`, `accessed_at: 2026-07-01`,
`applies_to: [ vendor_<slug>, tool_<slug> ]`, `claim_types: [product, license, hosting, pricing, api, privacy]` (trim to what applies).

## File 4 — `src/_data/reviews/<slug>-2026-07.yaml`
`id: review_2026_07_<slug_underscored>`, `entity_type: tool`, `entity_id: tool_<slug>`,
`reviewed_at: '2026-07-01'`, `review_status: current`, `next_review_due: '2026-10-01'`,
`source_ids: [ source_<slug>_overview_2026_07 ]`.

## File 5 — `src/_data/scorecards/<slug>-eu-smb.yaml`
`id: scorecard_<slug_underscored>_eu_smb`, `entity_type: tool`, `entity_id: tool_<slug>`,
`context: { category_id: <given>, segment_id: segment_eu_smb, review_id: review_2026_07_<slug> }`,
`scores:` MUST include ALL 11 dimensions, each `{ value: 1-5 integer, reason: <string> }`:
`directory_rating, gdpr_conformity, agent_readiness, agent_governance, agent_actionability, agent_recovery, modern_ui, ease_of_use, complexity, lock_in_risk, costs`.
- Note scale DIRECTION: for `complexity` and `lock_in_risk`, LOWER is better (1 = simplest / lowest lock-in). For all others higher is better.
- `directory_rating`: set a reasonable overall value + reason (the parent will recompute it to the exact formula value afterward, so don't agonize; do NOT add an `override_reason`).
- On the 2-3 dimensions where you have the firmest sourced facts (usually gdpr_conformity, lock_in_risk, costs), add optional `confidence: high|medium|low` and an `evidence:` list of `{ source_id: source_<slug>_overview_2026_07, claim: "<checkable fact>", checked_at: 2026-07-01 }`. Keep claims to facts you actually verified.

## File 6 — `src/content/tools/<slug>.md`
Match `seafile.md` structure exactly. Frontmatter: `status: online`, `content_type: tool_profile`, `tags: [toolContent]`, `entity_id: tool_<slug>`, `layout: layouts/article.njk`, `eyebrow: Tool Profile`, `title:`, `summary:`, `best_for:`, `avoid_if:`, `permalink: false`, `source_ids: [source_<slug>_overview_2026_07]`, plus `seo:` (primary_query `<Tool> review`, secondary_queries, search_intent: comparison, target_question, direct_answer, schema_type: SoftwareApplication, last_updated: 2026-07-01) and `aeo:` (answer_summary, follow_up_questions: >=3). Body H2 sections, in this order (from the style guide's tool-profile template): `## Short Answer`, `## Best For`, `## Avoid If`, `## Agent Fit`, `## GDPR And Data Handling`, `## Alternatives`.
- `## Agent Fit` MUST have all four: ≥2 tool-specific delegatable actions, ≥1 explicit human-approval trigger, audit/recovery note, and a one-sentence agent-readiness verdict.
- `## GDPR And Data Handling` MUST cover all five: vendor HQ/jurisdiction, EU data region (available/not/confirm), DPA (public/on request/not found), subprocessor list (public/not/confirm), and the single most important diligence action. Include one "not legal advice / does not certify" sentence.
- Pricing signal must appear in Best For or Avoid If (model + relative tier + one concrete signal like a plan name or threshold — only if you verified it; otherwise say pricing is undisclosed/confirm).
- If you write "sovereign/sovereignty" include a basis word (control, jurisdiction, data residency, export, portability, lock-in). If you write "GDPR-compliant/GDPR compliance" you MUST include a non-certification caveat.
- `## Alternatives` should link 2-3 existing tool profiles in the same category where possible (you may link the sibling tools being created in this same batch — the parent will confirm they resolve).

## When done
Write all 6 files, then reply with: the tool name, the 6 file paths, the key verified facts (jurisdiction, license, DPA status, hosting), and any field you had to mark `unknown` because you could not verify it. Keep the reply under 200 words. Do not edit the category YAML, the keyword map, or any other tool's files. Do not run builds.
