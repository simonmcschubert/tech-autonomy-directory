# Research brief: Microsoft SharePoint, OneNote and Loop in Microsoft 365 (cloud)

You are one of several independent AI researchers. Other AI vendors research the same questions separately, and a script then checks every quote you give against the page you cite. Facts are only published when independent researchers agree and their quotes are found. A wrong answer is worse than `unknown`.

## Rules

1. **Work independently.** Do not read any file in this repository except this brief, and do not look at other researchers' outputs. Use only the public web.
2. **Prefer primary sources:** the vendor's own website, documentation, legal pages, pricing page, trust center, status page and code repository. For company ownership and headquarters, company registers, the vendor's imprint and reputable news are fine.
3. **Every known answer needs evidence:** the URL of the specific page (not a homepage, unless the fact is on the homepage) and a quote copied **verbatim** from the visible text of that page, at least three consecutive words and at most 300 characters. For short facts such as a price or a heading, include the neighbouring words, for example the plan name or "billed annually". You may shorten a quote with `...`, but each remaining part must again be at least three consecutive words copied exactly. Do not paraphrase, translate or fix typos inside quotes. Quote the page you cite, not a different page that says the same.
4. **Answer `unknown`** when you cannot find evidence, when sources contradict each other, or when you are not sure the evidence applies to this offering. Add a short `note` explaining why.
5. **Answer for this offering only:** Vendor cloud. The vendor runs the software for the customer (SaaS or the vendor's managed hosting). Plan-dependent answers follow each criterion's definition (for example "on the cheapest paid plan").
6. Use web search and page-fetch tools if you have them. If you only have a shell, fetch pages with `curl -sL`.
7. Today is 2026-12-25. Ignore information that is clearly outdated.

## Offering

- Tool: Microsoft SharePoint / OneNote / Loop (vendor: Microsoft)
- Offering: Microsoft SharePoint, OneNote and Loop in Microsoft 365 (cloud) (`microsoft-sharepoint-onenote-loop--cloud`)
- Deployment: Vendor cloud
- Starting point: https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration

## Questions

Answer every field below. Scored criteria take exactly one of the listed values (`yes`, `partial`, `no`) or `unknown`. Info fields take the format given.

### `dp.dpa_published`

Is a GDPR data processing agreement (Art. 28) available without negotiation?

- `yes`: A DPA is published on the website or can be accepted self-service (for example in the admin console).
- `partial`: A DPA exists but is only sent on request or only for some plans.
- `no`: No DPA is offered, or the vendor states that customers cannot get one.
- `unknown`: no reliable evidence found.

Where to look: Legal, privacy, trust or GDPR pages; "DPA", "data processing addendum", "Auftragsverarbeitung".

### `dp.subprocessors_published`

Is there a public list of subprocessors with their purpose and location?

- `yes`: A public list names each subprocessor with its purpose and location or region.
- `partial`: A list exists but lacks purpose or location, or is only available on request or after login.
- `no`: No subprocessor list is available.
- `unknown`: no reliable evidence found.

Where to look: Trust center, legal pages, DPA annex.

### `dp.eu_data_residency`

Can customer content be stored in the EU/EEA or Switzerland?

- `yes`: Storage of customer content in the EU/EEA/CH is the default or can be chosen on all paid plans.
- `partial`: EU/EEA/CH storage only on some plans, only for some data, or only on request.
- `no`: Customer content is stored outside the EU/EEA/CH only.
- `unknown`: no reliable evidence found.

Where to look: Data residency, data location, hosting or trust pages; DPA annex on locations.

### `dp.eu_contracting_entity`

Do customers in the EU contract with a company based in the EU/EEA or Switzerland?

- `yes`: The terms name an EU/EEA/CH entity as the contracting party for EU customers.
- `no`: EU customers contract with an entity outside the EU/EEA/CH.
- `unknown`: no reliable evidence found.

Where to look: Terms of service ("you are contracting with"), imprint, DPA parties.

### `dp.no_ai_training_on_customer_data`

Does the vendor commit not to use customer content to train AI models?

- `yes`: Terms, DPA or an official policy state that customer content is not used to train AI models (or only with opt-in).
- `partial`: Customer content can be used for training, but the customer can opt out, or the commitment covers only some plans.
- `no`: Customer content is used for training by default without an opt-out.
- `unknown`: no reliable evidence found.

Where to look: AI terms, AI or trust FAQ, DPA, privacy policy.

### `exit.full_export`

Can an admin export all core data self-service in a documented format?

- `yes`: Self-service export of all core objects (for example CSV, JSON or a standard format) is documented.
- `partial`: Export misses core objects, needs support, or uses an undocumented format.
- `no`: No self-service export of core data.
- `unknown`: no reliable evidence found.

Where to look: Help center articles on export, backup or migration; admin documentation.

### `exit.export_on_all_plans`

Is the data export available on all paid plans?

- `yes`: The export described in exit.full_export is available on every paid plan.
- `partial`: Export is limited on lower plans (for example fewer objects or a size limit).
- `no`: Export is only available on higher or enterprise plans.
- `unknown`: no reliable evidence found.

Where to look: Pricing comparison table, export help articles.

### `exit.deletion_documented`

Is the deletion of customer data after cancellation documented with a time frame?

- `yes`: Documentation, terms or DPA state that customer data is deleted after cancellation and give a time frame.
- `partial`: Deletion is mentioned without a time frame, or only on request.
- `no`: Nothing is documented about deletion.
- `unknown`: no reliable evidence found.

Where to look: DPA, terms, data retention or account deletion help pages.

### `exit.open_source_licence`

Is the core product available under an OSI-approved open-source licence?

- `yes`: The core product's source code is published under an OSI-approved licence.
- `partial`: Source is available under a non-OSI licence, or important features are closed (open core).
- `no`: The product is proprietary.
- `unknown`: no reliable evidence found.

Where to look: Code repository LICENSE file, pricing page (community vs enterprise edition).

### `exit.self_host_option`

Can the same product be run by the customer or a hosting partner of its choice?

- `yes`: A self-hosted edition with the core features is available to all customers.
- `partial`: Self-hosting is only available for enterprise customers or lacks core features.
- `no`: The product is only available as the vendor's cloud service.
- `unknown`: no reliable evidence found.

Where to look: Pricing, download or deployment pages.

### `sec.sso`

Does the product support single sign-on (SAML or OpenID Connect) without an enterprise plan?

- `yes`: SSO via SAML or OIDC is available on the cheapest paid plan or at no extra charge.
- `partial`: SSO is available only on higher plans or as a paid add-on.
- `no`: No SAML or OIDC SSO.
- `unknown`: no reliable evidence found.

Where to look: Pricing comparison table, security or SSO help pages.

### `sec.mfa_enforcement`

Can an admin enforce two-factor authentication for all users?

- `yes`: Admins can require 2FA/MFA for all users of the account.
- `partial`: 2FA is available but cannot be enforced by an admin, or enforcement needs a higher plan.
- `no`: No 2FA.
- `unknown`: no reliable evidence found.

Where to look: Security settings help pages, admin documentation.

### `sec.audit_log`

Is there an admin audit log of user and admin actions?

- `yes`: An audit log of logins and admin and user actions is available on standard paid plans.
- `partial`: The audit log is limited (for example logins only) or only on higher plans.
- `no`: No audit log.
- `unknown`: no reliable evidence found.

Where to look: Admin or security documentation, pricing comparison.

### `res.status_page`

Is there a public status page with an incident history?

- `yes`: A public status page shows current status and past incidents.
- `partial`: A status page exists but shows no incident history.
- `no`: No public status page.
- `unknown`: no reliable evidence found.

Where to look: status.<vendor domain>, footer links, help center.

### `res.restore`

Can customers restore deleted or overwritten data themselves?

- `yes`: Self-service restore of deleted items or earlier versions for at least 30 days, or self-service backups.
- `partial`: Restore only for a shorter period, only for some objects, or only through support.
- `no`: Deleted data cannot be restored.
- `unknown`: no reliable evidence found.

Where to look: Help pages on trash, recycle bin, version history, backup and restore.

### `res.breach_notification`

Does the vendor commit to notifying customers of personal data breaches within a defined time?

- `yes`: The DPA or terms commit to notification within a stated time (for example 24, 48 or 72 hours) or "without undue delay".
- `no`: No notification commitment found.
- `unknown`: no reliable evidence found.

Where to look: DPA section on personal data breaches.

### `ai.public_api`

Is there a documented public API for reading and writing data?

- `yes`: A documented REST or GraphQL API with read and write access is available on standard paid plans.
- `partial`: The API is read-only, limited, or only on higher plans.
- `no`: No public API.
- `unknown`: no reliable evidence found.

Where to look: Developer documentation, API reference, pricing comparison.

### `cost.public_pricing`

Are prices public for all cloud plans or all self-hosted software licences, as applicable?

- `yes`: Prices are public for every plan or licence of this offering, including the highest tier. An explicitly free licence counts as a published price of zero.
- `partial`: Some prices are public, but at least one plan or licence requires a quote.
- `no`: No prices are public for this offering.
- `unknown`: no reliable evidence found.

Where to look: Pricing and licensing pages. For self-hosted software, check licence prices only. Exclude hosting, staff and optional services.

### `dp.non_us_jurisdiction`

Are both the vendor and its ultimate parent company headquartered outside the United States?

- `yes`: Neither the vendor nor its ultimate parent company is headquartered in the US.
- `no`: The vendor or its ultimate parent company is headquartered in the US.
- `unknown`: no reliable evidence found.

Where to look: About page, imprint, investor or acquisition announcements, company register.

### `exit.api_read_access`

Can all core data be read through a documented API?

- `yes`: The public API documentation covers read access to all core objects.
- `partial`: The API covers only some core objects, or only on higher plans.
- `no`: No documented read API.
- `unknown`: no reliable evidence found.

Where to look: Developer or API reference.

### `sec.role_permissions`

Can admins restrict what users see and do with roles or permission sets?

- `yes`: Configurable roles or permission sets control access to data and actions.
- `partial`: Only fixed roles (for example admin and member).
- `no`: All users have the same rights.
- `unknown`: no reliable evidence found.

Where to look: User management and permissions documentation.

### `sec.certification`

Does the vendor hold a current independent security certification for this service?

- `yes`: A current ISO/IEC 27001 certificate, SOC 2 Type II report or BSI C5 attestation covers the service.
- `partial`: Certification covers only the hosting provider or another part of the company, or is announced as in progress.
- `no`: No independent certification.
- `unknown`: no reliable evidence found.

Where to look: Trust center, security or compliance pages.

### `sec.vulnerability_disclosure`

Is there a public way to report security vulnerabilities?

- `yes`: A vulnerability disclosure policy, security.txt, SECURITY.md or bug bounty programme is published.
- `no`: No published way to report vulnerabilities.
- `unknown`: no reliable evidence found.

Where to look: /.well-known/security.txt, security page, SECURITY.md in the repository.

### `res.uptime_sla`

Is an uptime SLA published?

- `yes`: An uptime commitment is published for standard paid plans.
- `partial`: An SLA exists only for enterprise plans or on request.
- `no`: No uptime SLA.
- `unknown`: no reliable evidence found.

Where to look: SLA page, terms, pricing comparison.

### `ai.webhooks`

Can the tool notify other systems of changes through webhooks or event subscriptions?

- `yes`: Configurable webhooks or event subscriptions for core objects.
- `partial`: Webhooks for only a few events, or only on higher plans.
- `no`: No webhooks.
- `unknown`: no reliable evidence found.

Where to look: Developer documentation on webhooks or events.

### `ai.official_mcp_server`

Does the vendor provide an official MCP server for AI agents?

- `yes`: An official MCP server from the vendor is generally available.
- `partial`: An official MCP server is in beta or preview.
- `no`: No official MCP server (community servers do not count).
- `unknown`: no reliable evidence found.

Where to look: Developer documentation, changelog, announcements, the vendor's GitHub organisation.

### `ai.scoped_access`

Can API access be limited to specific permissions (least privilege)?

- `yes`: OAuth scopes or API tokens with configurable permissions.
- `partial`: API tokens inherit the full rights of a user or role, without narrower scopes.
- `no`: API access cannot be limited.
- `unknown`: no reliable evidence found.

Where to look: API authentication documentation.

### `ai.api_actions_audited`

Are actions taken through the API recorded in the audit log?

- `yes`: The audit log records API actions and identifies the token, app or integration.
- `partial`: API actions are logged but not attributed to the token or app.
- `no`: API actions are not recorded in an audit log.
- `unknown`: no reliable evidence found.

Where to look: Audit log documentation.

### `cost.free_option`

Can a small team use the product for free?

- `yes`: A free plan or free self-hosted edition is usable by a team of at least 3 people without a time limit.
- `partial`: A free plan exists but is limited to fewer than 3 users or to core features only for a short time.
- `no`: Only a time-limited trial, or no free option.
- `unknown`: no reliable evidence found.

Where to look: Pricing page, download page.

### `cost.nonprofit_discount`

Is a discount for nonprofits published?

- `yes`: A nonprofit discount or programme is published.
- `no`: No published nonprofit discount.
- `unknown`: no reliable evidence found.

Where to look: Pricing page, nonprofit or "for good" programme pages.

### `cost.monthly_billing`

Can paid plans be billed monthly?

- `yes`: Monthly billing is available for the paid plans.
- `partial`: Monthly billing only for some plans.
- `no`: Only annual contracts.
- `unknown`: no reliable evidence found.

Where to look: Pricing page, billing FAQ.

### `info.hq_country`

In which country is the vendor headquartered (ISO 3166-1 alpha-2)?

Format: ISO 3166-1 alpha-2 code, for example "DE". Use `unknown` if not found.

### `info.ultimate_parent`

What is the vendor's ultimate parent company, if any, and its country?

Format: The top parent company's name without legal form, then its ISO 3166-1 alpha-2 country code in parentheses, for example "Alphabet (US)". Answer exactly "none" when no other company controls the vendor (for example when it is independent or itself publicly listed); give the reason in `note`, not in `value`. Use `unknown` if not found.

### `info.data_regions`

In which regions can customer content be stored?

Format: A JSON array of region codes, nothing else: "EU" for any location in the EU or EEA, "UK", "CH", "US", "CA", "AU", "JP", "IN", "SG", "BR", or an ISO 3166-1 alpha-2 code for other countries. Put cities, countries inside the EU or other details in `note`, not in `value`. Use `unknown` if not found.

### `info.licence`

Which licence applies to the core product (SPDX identifier, or "proprietary")?

Format: An SPDX licence identifier, for example "AGPL-3.0-only" or "BUSL-1.1", or exactly "proprietary". Use `unknown` if not found.

### `info.cheapest_paid_price`

What does the cheapest paid plan cost per user per month in EUR (billed annually, excluding VAT)? Give the plan name.

Format: An object {"amount": 12.5, "currency": "EUR", "plan": "Plan name"}, or "none" if no such plan exists. Price per user (seat) per month, billed annually, excluding VAT. Convert only if the page shows EUR; otherwise give the shown currency. Use `unknown` if not found.

### `info.sso_plan_price`

What does the cheapest plan with SAML or OIDC SSO cost per user per month in EUR (billed annually, excluding VAT)? Give the plan name.

Format: An object {"amount": 12.5, "currency": "EUR", "plan": "Plan name"}, or "none" if no such plan exists. Price per user (seat) per month, billed annually, excluding VAT. Convert only if the page shows EUR; otherwise give the shown currency. Use `unknown` if not found.

## Output

Write **only** a JSON file to `data/runs/2026-12-25-knowledge-base-yd2o/answers/microsoft-sharepoint-onenote-loop--cloud/mistral.json` (create missing folders). No other files. Format:

```json
{
  "offering": "microsoft-sharepoint-onenote-loop--cloud",
  "vendor": "mistral",
  "model": "<your exact model name or id>",
  "prompt_version": "research-2",
  "answered_at": "<ISO 8601 timestamp>",
  "answers": {
    "<field id>": {
      "value": "<value>",
      "evidence": [{ "url": "https://...", "quote": "verbatim text from the page" }],
      "note": "<optional, one sentence>"
    }
  }
}
```

Include every field id listed above in `answers`. For `unknown`, `evidence` may be empty. When the JSON file is written and valid, reply with one line: the file path and how many fields are known.
