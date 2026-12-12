---
status: online
content_type: guide
tags:
  - guideContent
source_ids:
  - source_enisa_sme_cybersecurity_guide_2026_06
  - source_edpb_sme_data_protection_guide_2026_06
  - source_eu_gdpr_regulation_2026_06
layout: layouts/article.njk
eyebrow: Checklist
title: Workspace Admin Controls Checklist For Small Teams
summary: Use this checklist to set the identity, sharing, data-residency, retention, logging, and offboarding controls a small European team should switch on in Microsoft 365 or Google Workspace before the defaults become a problem.
permalink: /guides/workspace-admin-controls-checklist/
seo:
  primary_query: workspace admin controls checklist
  secondary_queries:
    - Microsoft 365 admin baseline small business
    - Google Workspace security settings checklist
    - workspace suite admin setup for European SMB
  search_intent: checklist
  target_question: Which admin controls should a small European team switch on in Microsoft 365 or Google Workspace?
  direct_answer: >-
    A small team hardens a workspace suite by enforcing MFA and keeping a
    break-glass admin, running daily work off a non-admin account, tightening
    external-sharing defaults, confirming the data region, arranging a real
    backup because the suite is not one, turning on audit logs with alerts, and
    building a repeatable offboarding step. Work identity and sharing first.
  schema_type: Article
  last_updated: 2026-07-01
aeo:
  answer_summary: >-
    A workspace suite ships with defaults tuned for adoption, not for a small
    European team's risk. The controls that matter most are identity hygiene
    (MFA, a break-glass account, no daily work on a global admin), tighter
    external-sharing defaults, a confirmed data region, a real backup because
    native retention is not one, audit logging with alerts, and a repeatable
    offboarding step.
  follow_up_questions:
    - Is Microsoft 365 or Google Workspace retention the same as a backup?
    - How many global admins should a 10-person team have?
    - Are workspace suite external-sharing defaults safe out of the box?
---

## How To Use This Checklist

Run this in the first weeks of setting up Microsoft 365 or Google Workspace, not after a shared folder leaks or an ex-employee's account is still forwarding mail. A small European team hardens a workspace suite by enforcing multi-factor authentication and keeping one break-glass admin, doing daily work off a non-admin account, tightening the external-sharing defaults the suite ships with, confirming which region holds the data, arranging a real backup because the suite is not one, turning on audit logs with a few alerts, and making offboarding a repeatable step instead of a scramble. Work the groups in order: identity and sharing decide how much damage a single mistake or stolen password can do, while residency, retention, logging, and offboarding decide whether you can prove, recover, and clean up.

If you only have an hour, do Group 1 and Group 2. A workspace suite's identity layer and its external-sharing defaults are where most small-team incidents actually start: a phished password on an over-privileged account, or a "anyone with the link" file that turned out to be a client contract.

The exact setting names differ between Microsoft 365 and Google Workspace, and Microsoft changes admin-centre labels often, so treat every control below as "confirm the equivalent in your tenant" rather than a click-path. This page is operational guidance, not legal advice.

## Group 1: Identity And Admin Accounts — Who Can Sign In And Who Can Break Everything

The single global-admin account you set up on day one is a blast-radius problem. If it is phished, the attacker owns the whole tenant. Fix identity before anything else, because every other control assumes the sign-in layer holds.

| Control | What to switch on | Why it matters |
|---|---|---|
| MFA for everyone | Enforce phishing-resistant or app-based MFA on all accounts, admins first | ENISA's SME guidance treats MFA as a baseline access control; a password alone is the most common way a small tenant is breached. |
| No daily driving on a global admin | Give admins a separate low-privilege account for email and documents | If your everyday account can reset any password, one phishing click on a lunch break compromises the entire tenant. |
| Break-glass account | One emergency admin, strong unique credential stored offline, excluded from conditional-access lockouts | A recovery account is what gets you back in when your normal admin is locked out, disabled, or gone. |
| Least privilege for admin roles | Assign scoped roles (user admin, billing admin) instead of global admin | Most admin tasks do not need global rights; scoping the role limits what a mistake or a compromised admin can touch. |
| Limit the number of global admins | Two or three, not one and not everyone, with a named owner list | One global admin is a single point of failure; a dozen is an audit nightmare and a wide attack surface. |
| Conditional access / context-aware access | Restrict admin sign-in by device or location where the plan supports it | Confirm this in your tenant, it varies by plan, but gating admin access narrows who can reach the controls at all. |

The non-obvious part is the second row. Teams enforce MFA and think identity is done, then run all their real work on the same account that can delete every mailbox. Separate the privilege from the daily inbox even for a two-person admin team.

## Group 2: Sharing And External Access — What Leaves Your Tenant By Default

Workspace suites ship sharing defaults tuned for frictionless collaboration, which for a small team usually means too open. The default is often "anyone with the link" or unrestricted external sharing, and nobody chose that on purpose.

| Control | What to switch on | Why it matters |
|---|---|---|
| Default link scope | Set new share links to "specific people" or internal, not "anyone with the link" | A link that works for anyone is a public document the moment it lands in a forwarded email or a support ticket. |
| External sharing policy | Restrict or allowlist external domains for shared drives and sites | Unrestricted external sharing means any employee can hand a folder to any outside address without review. |
| Guest and external account governance | Review who has guest access, set expiry where supported | Guests accumulate; a contractor from last year should not still reach a shared drive. |
| Link expiry and download limits | Set expiry on external links, restrict download on sensitive shares where available | A share with no expiry is permanent access nobody remembers granting. |
| Third-party app / OAuth access | Restrict which external apps users can grant tenant access to | An over-permissive OAuth grant is a data-exfiltration path that never shows up as a "share". |

Tightening sharing has a real cost: people will hit "you cannot share this externally" and complain. That friction is the point, but decide the allowlist up front so the answer is "add the domain" rather than "turn the control off". Turning it off to stop the tickets is how you end up back at the open default.

## Group 3: Data Residency And Tenant Region — Where The Data Actually Lives

Both major suites are US-headquartered vendors, so US jurisdiction applies even when data sits in the EU. Region and jurisdiction are two different questions, and a small team should be able to answer both when a client asks.

| Control | What to confirm | Why it matters |
|---|---|---|
| Data region / data boundary | Which region holds mail, files, and documents on your specific plan | Microsoft 365 documents an EU Data Boundary and Google Workspace offers a Europe data region on some plans; confirm what yours covers in your tenant. |
| Plan-gated residency | Whether the EU region requires a higher tier than you bought | Region controls are sometimes not available on the entry plan, so the cheapest tier can quietly place data outside the region you assumed. |
| What the region does not cover | Metadata, logs, cached content, support access | A region covers core data at rest, not everything; do not tell a client "all our data is in the EU" without checking the exclusions. |
| Vendor jurisdiction, recorded | Note the vendor's home jurisdiction alongside the region | Data residency in the EU does not remove US vendor jurisdiction; treat it as a diligence item you can explain, not a compliance stamp. |

The trade-off worth naming: choosing the EU region is the easy call, but it does not make jurisdiction go away, and pretending otherwise is worse than admitting it. For the full separation of these two ideas, see the sovereignty guides linked below.

## Group 4: Retention, Export And Backup Ownership — The Suite Is Not Your Backup

This is the control small teams most often get wrong. Native retention policies and a recycle bin are not a backup. They protect against some accidental deletes for a limited window; they do not protect you from ransomware, a malicious insider, a mistaken bulk delete discovered months later, or a suspended account.

| Control | What to arrange | Why it matters |
|---|---|---|
| Retention policies | Set retention that matches your accounting and dispute needs, not "keep forever" | GDPR expects personal data to be kept no longer than necessary; a defined retention period is a data-protection duty, not just tidiness. |
| A real, separate backup | A third-party or independent backup of mail, files, and documents, stored outside the tenant | ENISA's SME guidance treats regular, tested backups as a baseline; the suite's own retention lives inside the same account that a bad actor or a billing lapse can take down. |
| Tested restore | Confirm you can actually restore a mailbox and a folder, not just that the backup runs | An untested backup is a guess; the first restore should not be during a real incident. |
| Data export ownership | Know the export path (Content Search / eDiscovery, Google Takeout, admin export) and who owns it | Export is your exit and your recovery route; if nobody owns it, you find out it is broken when you need it. |
| Legal hold vs retention | Understand that a hold preserves data but is not a restorable backup either | A hold answers "we kept it for discovery", not "we can put the business back together". |

Say it plainly to whoever holds the budget: Microsoft 365 and Google Workspace do not back themselves up in the way you need. Budget for an independent backup, or accept that a suspended tenant or a bulk delete can be unrecoverable. This is the row people skip because the suite "feels" safe.

## Group 5: Audit Logs And Alerting — What You Can See After The Fact

You cannot investigate what you did not record. A small team does not need a security operations centre, but it does need the logs turned on and a handful of alerts pointed at the events that actually signal trouble.

| Control | What to switch on | Why it matters |
|---|---|---|
| Unified audit log | Confirm audit logging is enabled tenant-wide (it is not always on by default, and retention varies by plan) | A log that was never enabled cannot tell you what an attacker or an employee did before you noticed. |
| Admin-action logging | Ensure role changes, sharing-policy changes, and admin sign-ins are captured | Silent privilege escalation is how a small breach becomes a full one; you want it in the record. |
| A few targeted alerts | Alert on new global admin, mass download or delete, external forwarding rules, impossible-travel sign-ins | Alerting on the events that precede real incidents beats logs nobody reads. |
| Log retention and export | Know how long logs are kept on your plan and export the ones you need to keep longer | Default log retention can be shorter than your investigation window; export what your disputes and audits require. |
| A named reviewer | One person owns checking alerts, even at ten people | An unread alert queue is not oversight; it is storage with extra steps. |

Auto-forwarding to external addresses deserves its own alert. A quiet rule that copies every inbound mail to an outside account is a classic post-compromise move and rarely shows up unless you are watching for it.

## Group 6: Offboarding And Lifecycle — Closing Accounts Without Losing Data

An account that outlives the employee is both a security hole and a data-protection problem. Offboarding in a workspace suite is more than "delete the user", because deleting the user can also delete their mail and files.

| Control | What to do | Why it matters |
|---|---|---|
| Suspend before delete | Suspend or block sign-in immediately, delete later | Suspending cuts access now; deleting straight away can destroy data you still need or are obliged to keep. |
| Reassign and preserve data | Transfer or preserve the mailbox, files, and shared-drive ownership | Files owned by a deleted user can vanish; ownership should move to a manager or shared drive first. |
| Revoke sessions and app access | Force sign-out, revoke tokens, remove OAuth grants and device access | A signed-in session or a lingering app token can outlive the disabled password. |
| Remove from shares and groups | Pull the account from external shares, groups, and delegated mailboxes | Leftover membership is how a departed person keeps a path back in. |
| Handle forwarding and delegation | Check for and remove any forwarding rules and mailbox delegation | An offboarding that misses a forwarding rule quietly leaks mail after the person is gone. |
| A written offboarding checklist | One repeatable list, owned by someone, run every time | Ad-hoc offboarding is where the forgotten access always hides. |

## A Minimum Viable Admin Baseline

If a 10-person team can only do one pass, switch these on first. This is the baseline that removes the most risk for the least admin effort.

| Priority | Control | Why it is first |
|---|---|---|
| 1 | MFA enforced for everyone, admins first | Closes the most common breach path before anything else matters. |
| 2 | A separate break-glass admin, daily work off admin accounts | Removes the single-account blast radius that makes a phish catastrophic. |
| 3 | Two or three global admins, scoped roles for the rest | Shrinks the attack surface and the audit burden at once. |
| 4 | External-sharing default set to "specific people", OAuth apps restricted | Stops the open-by-default share that leaks a contract or a client list. |
| 5 | An independent, tested backup of mail and files | The suite is not a backup; this is the recovery path you cannot improvise. |
| 6 | Audit log enabled, alerts on new admin / mass delete / external forwarding | Turns "we think we are fine" into something you can actually check. |
| 7 | A one-page offboarding checklist with a named owner | Closes the door that departing employees otherwise leave open. |

Do these seven and you have covered identity, sharing, recovery, visibility, and lifecycle, which is most of the practical risk a small team carries. Residency and retention tuning come next, once the sign-in and sharing layers hold.

## The Verdict

A small European team's workspace suite is administered well enough when MFA is enforced, daily work runs off non-admin accounts, there is a break-glass admin and only a handful of global admins, external-sharing defaults have been tightened from their open starting point, you can say which region holds your data and that the vendor's jurisdiction is separate from it, you hold an independent and tested backup because the suite is not one, audit logs are on with alerts pointed at real trouble, and offboarding is a written step someone owns. None of this ships switched on by default; the defaults favour adoption over your risk. Work identity and sharing first, then residency, retention, logging, and lifecycle. Confirm the exact controls in your own Microsoft 365 or Google Workspace tenant, because the labels move and the plans differ. This is operational guidance, not legal advice.

## Related Pages

- Compare the two suites this checklist targets in the [Google Workspace vs Microsoft 365 comparison](/comparisons/google-workspace-vs-microsoft-365/), or read the [Microsoft 365 profile](/tools/microsoft-365/) and the [Google Workspace profile](/tools/google-workspace/).
- Browse the shortlist and trade-offs in the [workspace suites category guide](/categories/workspace-suites/).
- Own your exit and recovery path with the [email and document export checklist](/guides/email-document-export-checklist/).
- Place these controls inside broader diligence with the [software sovereignty checklist for European SMBs](/guides/software-sovereignty-checklist-smb/).
- Understand why an EU region is not the whole story in [data residency vs vendor jurisdiction](/guides/data-residency-vs-vendor-jurisdiction/).
