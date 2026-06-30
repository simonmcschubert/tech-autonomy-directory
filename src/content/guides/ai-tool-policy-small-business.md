---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_eu_gdpr_regulation_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_enisa_sme_cybersecurity_guide_2026_06
layout: layouts/article.njk
eyebrow: Guide
title: AI Tool Policy For Small Businesses
summary: A lightweight, ready-to-adapt AI-use policy a small European team can actually adopt — covering approved tools, what data may go in, admin controls, human review, shadow AI, and vendor diligence. A starting template, not compliance certification.
permalink: /guides/ai-tool-policy-small-business/
seo:
  primary_query: AI tool policy small business
  secondary_queries:
    - AI use policy template small business
    - AI acceptable use policy SMB
    - how to write an AI policy for a small team
    - employee AI tool policy GDPR
  search_intent: how_to
  target_question: How does a small business write an AI tool policy its team will actually follow?
  direct_answer: >-
    A workable small-business AI policy fits on one page: list the approved
    tools and account tiers, state plainly what data may and may not go into
    them, set admin defaults (SSO, training opt-out, retention), require human
    review before AI output reaches a customer, and name a review date. Keep it
    short enough to read and specific enough to enforce — it is a starting
    template, not legal advice or compliance certification.
  schema_type: Article
  last_updated: 2026-06-30
aeo:
  answer_summary: >-
    A small European team needs a one-page AI policy that names approved tools
    on business tiers with no-training commitments, states what data may and may
    not go in, sets admin defaults like SSO and training opt-out, requires human
    review of customer-facing output, and is reviewed on a fixed cadence. It is a
    starting template, not compliance certification.
  follow_up_questions:
    - What data should an AI policy forbid putting into AI tools?
    - Do free AI accounts train on our data?
    - How is an AI policy different from turning on a tool's AI features?
---

## A Small Business AI Policy In One Page

The AI policy a small European team will actually follow is short, specific, and enforceable on a Friday afternoon. It does five things: it lists the **approved tools and account tiers**, states plainly **what data may and may not go in**, sets **admin defaults** (SSO, training opt-out, retention), requires **human review** before AI output reaches a customer, and fixes a **review date**. Everything else is detail.

This page gives you that policy as a ready-to-adapt outline plus a data decision table. It is a starting template, not legal advice and not a compliance certification — adapt it to your business, and have anything high-stakes reviewed by someone qualified.

One framing to hold onto: you are not aiming for a perfect policy, you are aiming for one that is **sovereign enough** — concrete enough to keep client data out of the wrong tools and to make a bad AI output someone's job to catch, without a governance program your team has no time to run.

## Approved Tools And Accounts

Decide, in writing, which AI tools are approved and on which account tier. The tier matters more than the brand.

- **Use business, Team, or Enterprise tiers, not personal or free accounts.** Paid business tiers are where vendors typically commit to not training their models on your inputs, offer a signable Data Processing Agreement, and expose admin controls. Free and personal tiers often reserve broader rights over your content. **Verify the no-training commitment in the current terms for your specific plan** — it changes by tier and by date, and a blog post is not a contract.
- **Name the accounts people may use.** "ChatGPT" is not an approved tool; "our company ChatGPT Team workspace, signed in with your work SSO" is. An approved tool on a personal login is an unapproved tool.
- **Never paste client or confidential data into a personal or free tool**, a browser extension you have not vetted, or a consumer chatbot, even for a quick draft. The convenience is real and the leak is permanent.
- **Keep a short approved list and a way to request additions.** A two-line request route ("ask in #tools, name the data it will touch") prevents the policy from being routed around.

Native AI features inside tools you already pay for count too: if your CRM or helpdesk added an AI assistant, it is in scope and needs the same data and review rules.

## What Data May And May Not Go In

This is the section that prevents most real harm. The rule is **data minimisation**: put in the least the task needs, and never special-category, sensitive, or client-confidential data without a clear basis.

| Data | Into an approved business-tier tool? | Notes |
|---|---|---|
| Public or already-published content | Allowed | Marketing copy, public docs, published prices. |
| Internal drafts, non-sensitive notes | Allowed, minimise | Strip names and identifiers you do not need. |
| Customer personal data (names, emails, account details) | Only with a basis and a DPA | You are the controller; the tool is a processor. Minimise and pseudonymise where you can. |
| Special-category data (health, biometric, religion, political, trade-union) | Not without a specific lawful basis and review | High bar under the GDPR. Default to no. |
| Client-confidential or NDA-covered material | Default no; only if contract and tool terms allow | Check the client contract before the tool's terms. |
| Secrets — passwords, API keys, card numbers | Never | A prompt box is not a vault. |
| Source code you do not own the rights to share | Default no | Check licence and client agreements first. |

Two practices make the table workable. First, **pseudonymise**: replace "Maria Rossi, invoice overdue" with "Customer A, invoice overdue" when the AI does not need the identity. Second, when in doubt, treat the data as the most sensitive thing it contains — a "quick summary" of a support thread can carry health details you did not notice.

## Admin Controls To Set Once

A policy that depends on every employee making the right call every time will fail. Set the defaults centrally so the safe path is the default path.

- **SSO / single sign-on** so access maps to employment, and leavers lose access when they leave.
- **Tenant / workspace settings** configured by an admin, not left at vendor defaults — especially data-sharing and model-training switches.
- **Training opt-out turned on** and verified in the admin console, not assumed from the plan name.
- **Retention configured deliberately**: how long prompts, outputs, and logs are kept, and whether you can shorten it. Long default retention is a quiet liability.
- **A named owner.** One person owns the AI tool list, the admin settings, and the review date. Without an owner, the policy decays.

## Human Review And Approval

AI output is a draft until a human signs off. The policy should make that non-negotiable for anything that leaves the building.

- **AI drafts are reviewed by a person before any customer-facing use** — emails, proposals, support replies, published content, anything a customer or regulator could read.
- **Agents and automations need approval gates.** An AI assistant that suggests a reply is low-risk; an agent that *sends* the reply, issues a refund, edits a record, or deletes data must pause for human approval on those consequential actions. Define the boundary before you turn the agent on: what it may read, draft, send, and delete, and where a human must approve.
- **Keep the human accountable, not the tool.** "The AI wrote it" is not a defence to a customer or a regulator. The person who hits send owns the output.

This is also where the most expensive misconception lives, so it gets its own section.

## Native AI Features Are Not Governed Agent Readiness

A tool shipping an AI feature does not mean it is safe to delegate work to. **Native AI features are not the same as governed agent readiness.** A polished assistant bolted onto a tool with all-or-nothing permissions, thin audit logs, and no rollback is *more* dangerous than no AI at all, because it acts confidently inside a system you cannot supervise.

Governed agent readiness is the boring infrastructure: scoped permissions, clear approval points for consequential actions, audit logs that show what the agent did, and a way to reverse a bad run. Before you let an agent act — not just suggest — confirm those exist. See [AI features vs agent readiness](/guides/ai-features-vs-agent-readiness/) for how to tell them apart, and the [automation governance checklist](/guides/automation-governance-checklist/) for the controls to put around an agent that does act.

## Shadow AI: The Risk You Cannot See

The biggest real-world risk for a small team is not the approved tool — it is the unapproved one nobody told you about. **Shadow AI** is the employee pasting a client contract into a free chatbot to "tidy it up", the browser extension that reads every page, the personal AI account used for work because it was faster. ENISA's guidance for SMBs treats unmanaged tools and weak access control as a core small-business exposure, and shadow AI is exactly that.

You reduce it by making the sanctioned path easy and the policy non-punitive:

- **Provide a good approved tool** so people are not driven to free ones. Friction is what creates shadow AI.
- **Make requesting a new tool fast and blameless.** If asking is slow, people stop asking.
- **Say plainly that pasting client or sensitive data into unapproved tools is the line** — and that the goal is to protect customers, not to police curiosity.

## Vendor Diligence Before You Approve A Tool

Before a tool joins the approved list, run a short diligence pass. These are signals to weigh, not box-ticks — and none of them is a compliance certification.

- **Jurisdiction:** who legally controls the vendor, and where? Note it; it is a signal, not an automatic disqualifier.
- **Data residency:** where is data stored and processed, including backups and logs? Residency is not the same as vendor jurisdiction — an EU-hosted service can be run by a non-EU vendor.
- **DPA:** is there a current, signable Data Processing Agreement? Under the GDPR you are typically the controller and the AI vendor a processor, which makes a DPA the baseline, not a nice-to-have.
- **Training and retention terms** for your specific plan, dated.
- **Subprocessors:** is there a named, dated list of who else touches the data?

Run this through the [vendor diligence checklist for European SMBs](/guides/vendor-diligence-checklist-european-smb/) for the full version, and record the source and review date for each answer so a later you can re-check it.

## A Ready-To-Adapt Policy Outline

Copy this, fill the brackets, keep it to one page:

1. **Purpose** — "We use AI tools to [work] while protecting customer data and quality. This policy is how."
2. **Approved tools** — the named tools and account tiers people may use, and how to request a new one.
3. **Data rules** — the allowed/not-allowed table above, adapted to your data; minimise and pseudonymise by default.
4. **Account rules** — business/Team/Enterprise tiers only, work SSO only, no personal or free accounts for work data.
5. **Human review** — AI output is reviewed before any customer-facing use; agents need approval gates on consequential actions.
6. **Admin defaults** — SSO, training opt-out on, retention set, owner named.
7. **What to do if something leaks** — who to tell, fast, no blame for reporting.
8. **Owner and review date** — one named owner; reviewed at least [every 6 months].

## Review Cadence

An AI policy goes stale faster than most. Vendor terms, plan tiers, training defaults, and the tools your team uses all change within a quarter. **Set a fixed review cadence — at least every six months, and immediately when you add a tool or a vendor changes its terms.** At each review, re-check the training opt-out, the DPA, the approved list against what people actually use, and whether any new agent has been switched from "suggest" to "act".

A short policy you revisit beats a long one you wrote once and forgot. This page is a starting template to adapt, not legal advice and not a certification that your AI use is compliant.

## Related Questions

### What data should an AI policy forbid putting into AI tools?

By default: secrets (passwords, keys, card numbers), special-category data (health, biometric, political, trade-union), and client-confidential or NDA-covered material. Customer personal data goes in only with a lawful basis, a DPA, and minimisation. When unsure, treat the data as the most sensitive thing it contains.

### Do free AI accounts train on our data?

Often, yes — free and personal tiers commonly reserve broader rights to use your inputs, while paid business, Team, and Enterprise tiers typically commit not to train on them and offer a DPA. But this varies by vendor, plan, and date, so verify the no-training commitment in the current terms for your exact plan rather than trusting the tier name.

### How is an AI policy different from turning on a tool's AI features?

Turning on a feature is a setting; a policy is governance. A native AI feature does not bring scoped permissions, approval gates, audit logs, or rollback — those are what make delegating work to an agent safe. The policy decides what data may go in, who reviews output, and where a human must approve, regardless of which features ship.

## Related Pages

- [AI features vs agent readiness](/guides/ai-features-vs-agent-readiness/) — why a shipped AI feature is not a governable agent.
- [Vendor diligence checklist for European SMBs](/guides/vendor-diligence-checklist-european-smb/) — the full pass before a tool joins the approved list.
- [Software sovereignty checklist for SMBs](/guides/software-sovereignty-checklist-smb/) — keeping practical control over the tools you adopt.
- [Automation governance checklist](/guides/automation-governance-checklist/) — the controls to put around an agent that actually acts.
