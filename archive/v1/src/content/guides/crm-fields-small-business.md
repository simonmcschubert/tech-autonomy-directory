---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
layout: layouts/article.njk
eyebrow: Guide
title: Which CRM Fields A Small Business Actually Needs
summary: A practical, opinionated guide to the minimum useful CRM field set for a European SMB — built around data minimisation so you collect less, govern less, and have less to export when you migrate or leave.
permalink: /guides/crm-fields-small-business/
seo:
  primary_query: CRM fields small business
  secondary_queries:
    - what fields should a CRM have
    - minimum CRM fields
    - CRM custom fields small business
    - CRM data minimisation
  search_intent: how_to
  target_question: Which fields does a small business actually need in its CRM?
  direct_answer: >-
    A small business needs about a dozen fields: name, email, phone, company,
    role, source, owner, lifecycle stage, and on the deal a value, stage, and
    close date. Skip everything you cannot keep accurate or justify keeping.
    Every extra field is more to maintain, govern under GDPR, and migrate later —
    so collect the minimum that drives a decision or an action.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    The useful CRM core is a contact (name, email, phone), a company (name,
    domain, size band), a relationship (owner, source, lifecycle stage), and a
    deal (value, stage, expected close). Avoid special-category data and any
    field nobody maintains. Fewer, consistent fields mean less to govern under
    GDPR, cleaner data for agents to act on, and a faster, cheaper migration.
  follow_up_questions:
    - What CRM fields should a small business avoid collecting?
    - Should I use custom fields or keep the default set?
    - How does data minimisation make a CRM agent-ready?
---

## The Minimum Useful CRM Field Set

A small business needs roughly a dozen fields, not the hundred a CRM ships with. The useful core is: a **contact** (name, email, phone), a **company** (name, domain, size band), a **relationship** (owner, source, lifecycle stage), and a **deal** (value, stage, expected close date). Everything else should earn its place by driving a decision, an action, or a legal requirement — or it should not exist.

The reason to keep the set small is not tidiness. Every field you collect is a field you must keep accurate, justify under GDPR, secure, and carry with you when you migrate. **Data minimisation** — collecting only what you need for a defined purpose — is both a privacy principle in the GDPR and the cheapest way to keep a CRM clean, portable, and safe to automate. Collect less, and you govern less, secure less, and export less.

This is editorial guidance for a busy operator, not legal advice or a GDPR certification. Your field set depends on your lawful basis and what you actually do with the data.

## The Core Fields Worth Having

These fields pull their weight in almost any small-business CRM. Each one feeds a decision (who to contact, what stage, how much), so it is worth the maintenance cost.

| Object | Fields worth keeping | What they're for |
|---|---|---|
| Contact | First name, last name, email, phone, role/job title | Reaching and addressing the right person |
| Company | Company name, domain/website, country, size band | Segmenting, routing, and de-duplicating |
| Relationship | Owner, source/channel, lifecycle stage, last activity date | Knowing who owns it, where it came from, and whether it's alive |
| Deal | Deal name, value, currency, pipeline stage, expected close date | The actual forecast and the next action |
| Consent/basis | Lawful basis, consent timestamp, marketing opt-in | Proving you may contact them, and how |

Notice what is doing the work: most fields are **structured and low-cardinality** — a stage from a fixed list, a country code, a size band. Free-text notes have a place, but they are not fields you report on or automate against.

## Fields To Avoid Collecting

The fields that hurt a small business fall into three groups. Cutting them is the single highest-leverage decision in CRM hygiene.

**Special-category and sensitive data.** Health, ethnicity, religion, political views, trade-union membership, sexual orientation, and biometric or genetic data carry the heaviest GDPR obligations and rarely belong in a sales CRM at all. Do not create a field for them; if a customer volunteers something sensitive in a note, that is a data-handling problem, not a column. The same caution applies to national ID numbers and full payment-card data — keep those in the systems built to hold them, not the CRM.

**Fields nobody maintains.** "Number of employees" you typed once in 2024, "industry" set on import and never reviewed, "LinkedIn URL" filled for one contact in twenty. A field that is 80% empty or stale is worse than no field: it implies a precision you do not have, and it misleads both people and agents. If you cannot name who keeps it current, delete it.

**Speculative "might be useful later" fields.** Birthday, secondary phone, assistant's name, twelve bespoke checkboxes from a campaign that ended. Collect these only when a current process reads them. Under data minimisation, "might be handy" is not a purpose.

## Custom Fields Versus Field Sprawl

Custom fields are where CRMs quietly rot. Each new field looks free, but the cost is paid later in stale data, ambiguous reporting, GDPR scope, and migration weight.

A workable rule: a custom field is justified only if you can answer three questions. **What decision or action depends on it? Who keeps it accurate? When do we review whether it's still used?** If any answer is "not sure", it is sprawl, not data.

- Prefer **picklists over free text** for anything you filter, report, or automate on. Free text is unanalysable and inconsistent.
- Reuse one well-named field rather than three overlapping ones ("status", "stage", "phase").
- Audit custom fields on a schedule — quarterly is enough for most SMBs — and archive anything below a usage threshold.

A CRM with 15 maintained fields beats one with 60 half-empty ones on every axis that matters: accuracy, privacy scope, automation, and exit.

## Required Versus Optional Fields

Make a field required only when the record is meaningless or unsafe without it, and when the person creating the record genuinely has the value. Over-requiring backfires: people type "n/a", "asdf", or "0" to get past the form, and now your "clean" required field is full of garbage that agents and reports trust.

- **Require** the few fields that gate the next step: contact name, email or phone, owner, and pipeline stage on a deal.
- **Make optional** anything situational — role, company size, source — and let it fill in over time.
- **Default, don't demand**, where you can: a sensible default stage or owner beats a mandatory blank field.

Required fields are also a consent surface. If a field is optional to your process but mandatory on a public form, you may be collecting more than your stated purpose supports.

## Field Hygiene For Agent-Readiness

Agent readiness is not a native AI feature in your CRM — it is whether your data is structured, consistent, and trustworthy enough for an automation to act on without supervision. Field design is most of that.

- **Consistent, enumerated values.** An agent can route a "Qualified" deal reliably; it cannot reason about a stage field that contains "Qualified", "qual", "QUALIFIED", and "warm". Picklists with a fixed vocabulary are what make a field actionable.
- **One fact per field.** "London, UK — referred by Anna" stuffed into a company field is invisible to automation. Split country, source, and note into their own structured fields.
- **Filled means true.** Agents trust non-empty fields. A stale or guessed value is worse than a blank one, because the automation will act on it confidently.
- **Stable identifiers.** A canonical email or company domain lets an agent de-duplicate and match; free-text company names with five spellings cause silent errors.

The same minimisation that helps privacy helps agents: fewer, cleaner, well-typed fields are a smaller, more reliable surface to act on, with a smaller blast radius when an automation gets it wrong. Before turning automations on, decide which fields an agent may write to and which require a human to approve — bulk edits to consent or lifecycle fields are a natural approval boundary.

## Consent, Lawful Basis, And Retention Per Field

Under the GDPR, every field you hold needs a purpose and a lawful basis, and you should not keep it longer than that purpose needs. Practically, that turns field design into governance design.

- **Tie fields to a purpose.** Marketing opt-in supports email campaigns; a deal value supports forecasting. A field with no purpose has no lawful basis and should be cut.
- **Record consent as data, not memory.** If you rely on consent, store when and how it was given — that is itself a small, justified field set.
- **Set retention by field, not just by record.** A closed-lost deal's notes may need a shorter life than the company record. Fewer fields make retention rules tractable.
- **Honour access and erasure.** Every field you hold is a field you must surface on a subject-access request and erase on a valid deletion request. Each one is future work you are signing up for.

The decision table below applies the minimisation lens field by field.

## Decision Table: Keep Or Cut

| Field | Keep? | Why / minimisation note |
|---|---|---|
| Name (first, last) | Keep | Core identifier; required to act on the record. |
| Email | Keep | Primary contact + de-dupe key; record lawful basis for use. |
| Phone | Keep | Useful contact channel; one field, not three. |
| Company name + domain | Keep | Domain is the reliable match key; name alone is messy. |
| Owner | Keep | Accountability and routing; make it required. |
| Lifecycle stage | Keep | Drives the next action; use a fixed picklist. |
| Source / channel | Keep | Attribution and segmentation; enumerate the values. |
| Deal value, stage, close date | Keep | The forecast itself; the reason the pipeline exists. |
| Lawful basis / consent timestamp | Keep | Governance, not vanity; proves you may contact them. |
| Country | Keep | Routing, tax, residency; use codes, not free text. |
| Company size band | Optional | Useful for segmenting; a band beats a precise count nobody updates. |
| Job title / role | Optional | Helpful for messaging; let it fill over time, don't require it. |
| Last activity date | Keep (auto) | Liveness signal; best set by the system, not by hand. |
| Birthday, assistant name, secondary phone | Cut | Speculative; no current process reads them. |
| Health, ethnicity, religion, political views | Cut | Special-category data; heaviest GDPR duties, no place in a sales CRM. |
| National ID, full card number | Cut | Belongs in purpose-built systems, not the CRM. |
| Free-text "industry", stale "employee count" | Cut | Chronically unmaintained; misleads people and agents alike. |
| Bespoke campaign checkboxes | Cut/archive | Sprawl once the campaign ends; archive on the quarterly review. |

## When A Bigger Field Set Is Justified

Minimisation is a default, not a dogma. Regulated sectors, complex products, or genuine account-based motions sometimes need more — and that can be sovereign enough if each field has a named purpose, an owner, and a retention rule. The test never changes: a field belongs in your CRM when it drives a decision or an action and someone keeps it true. A field that fails that test is not an asset; it is privacy scope, migration weight, and an agent waiting to act on bad data.

## Related Questions

### What CRM fields should a small business avoid collecting?

Three groups: special-category data (health, ethnicity, religion, political views, biometrics) and other sensitive identifiers like national ID or full card numbers; fields nobody maintains, which sit stale and mislead reports and agents; and speculative "might be useful" fields with no current process reading them. Each one adds GDPR scope and migration weight for no payoff.

### Should I use custom fields or keep the default set?

Start from the default set and add a custom field only when you can name the decision it drives, who keeps it accurate, and when you'll review it. Prefer picklists over free text, reuse one well-named field instead of several overlapping ones, and audit custom fields quarterly so sprawl does not accumulate.

### How does data minimisation make a CRM agent-ready?

Fewer, well-typed, consistently valued fields are a smaller and more reliable surface for an automation to act on. Enumerated picklists, one fact per field, and stable identifiers let an agent route, match, and de-duplicate without guessing — and the smaller field set keeps the blast radius small when an automation gets something wrong.

## Related Pages

- [CRM for privacy-conscious European SMBs](/categories/crm/) — how the shortlist CRMs compare on the same control and privacy trade-offs.
- [GDPR-compliant CRM for European SMBs](/guides/gdpr-compliant-crm/) — the privacy diligence behind the fields you keep.
- [Agent-ready CRM](/guides/agent-ready-crm/) — turning a clean field set into safe automation.
- [CRM data export and migration checklist](/guides/crm-data-export-migration-checklist/) — why fewer fields make leaving cheaper.
