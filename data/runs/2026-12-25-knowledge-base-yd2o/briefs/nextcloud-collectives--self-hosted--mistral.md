# Research brief: Nextcloud Collectives (self-hosted)

You are one of several independent AI researchers. Other AI vendors research the same questions separately, and a script then checks every quote you give against the page you cite. Facts are only published when independent researchers agree and their quotes are found. A wrong answer is worse than `unknown`.

## Rules

1. **Work independently.** Do not read any file in this repository except this brief, and do not look at other researchers' outputs. Use only the public web.
2. **Prefer primary sources:** the vendor's own website, documentation, legal pages, pricing page, trust center, status page and code repository. For company ownership and headquarters, company registers, the vendor's imprint and reputable news are fine.
3. **Every known answer needs evidence:** the URL of the specific page (not a homepage, unless the fact is on the homepage) and a quote copied **verbatim** from the visible text of that page, at least three consecutive words and at most 300 characters. For short facts such as a price or a heading, include the neighbouring words, for example the plan name or "billed annually". You may shorten a quote with `...`, but each remaining part must again be at least three consecutive words copied exactly. Do not paraphrase, translate or fix typos inside quotes. Quote the page you cite, not a different page that says the same.
4. **Answer `unknown`** when you cannot find evidence, when sources contradict each other, or when you are not sure the evidence applies to this offering. Add a short `note` explaining why.
5. **Answer for this offering only:** Self-hosted. The customer, or a hosting partner of its choice, runs the software. Plan-dependent answers follow each criterion's definition (for example "on the cheapest paid plan").
6. Use web search and page-fetch tools if you have them. If you only have a shell, fetch pages with `curl -sL`.
7. Today is 2026-12-25. Ignore information that is clearly outdated.

## Offering

- Tool: Nextcloud Collectives (vendor: Nextcloud)
- Offering: Nextcloud Collectives (self-hosted) (`nextcloud-collectives--self-hosted`)
- Deployment: Self-hosted
- Starting point: https://apps.nextcloud.com/apps/collectives

## Questions

Answer every field below. Scored criteria take exactly one of the listed values (`yes`, `partial`, `no`) or `unknown`. Info fields take the format given.

### `dp.telemetry_opt_in`

Does the self-hosted software avoid sending usage data to the vendor unless the operator opts in?

- `yes`: No telemetry, or telemetry is off by default (opt-in).
- `partial`: Telemetry is on by default but documented and can be switched off.
- `no`: Telemetry is on by default and cannot be switched off, or is undocumented.
- `unknown`: no reliable evidence found.

Where to look: Self-hosting or admin documentation on telemetry, usage statistics, "phone home", privacy settings.

### `exit.full_export`

Can an admin export all core data self-service in a documented format?

- `yes`: Self-service export of all core objects (for example CSV, JSON or a standard format) is documented.
- `partial`: Export misses core objects, needs support, or uses an undocumented format.
- `no`: No self-service export of core data.
- `unknown`: no reliable evidence found.

Where to look: Help center articles on export, backup or migration; admin documentation.

### `exit.open_source_licence`

Is the core product available under an OSI-approved open-source licence?

- `yes`: The core product's source code is published under an OSI-approved licence.
- `partial`: Source is available under a non-OSI licence, or important features are closed (open core).
- `no`: The product is proprietary.
- `unknown`: no reliable evidence found.

Where to look: Code repository LICENSE file, pricing page (community vs enterprise edition).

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

### `res.restore`

Can customers restore deleted or overwritten data themselves?

- `yes`: Self-service restore of deleted items or earlier versions for at least 30 days, or self-service backups.
- `partial`: Restore only for a shorter period, only for some objects, or only through support.
- `no`: Deleted data cannot be restored.
- `unknown`: no reliable evidence found.

Where to look: Help pages on trash, recycle bin, version history, backup and restore.

### `res.active_maintenance`

Is the self-hosted software actively maintained?

- `yes`: A release in the last 6 months and published security updates.
- `partial`: A release in the last 6–18 months.
- `no`: No release in the last 18 months, or the project is archived.
- `unknown`: no reliable evidence found.

Where to look: Releases page of the code repository, changelog.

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

### `sec.vulnerability_disclosure`

Is there a public way to report security vulnerabilities?

- `yes`: A vulnerability disclosure policy, security.txt, SECURITY.md or bug bounty programme is published.
- `no`: No published way to report vulnerabilities.
- `unknown`: no reliable evidence found.

Where to look: /.well-known/security.txt, security page, SECURITY.md in the repository.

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

### `info.hq_country`

In which country is the vendor headquartered (ISO 3166-1 alpha-2)?

Format: ISO 3166-1 alpha-2 code, for example "DE". Use `unknown` if not found.

### `info.ultimate_parent`

What is the vendor's ultimate parent company, if any, and its country?

Format: The top parent company's name without legal form, then its ISO 3166-1 alpha-2 country code in parentheses, for example "Alphabet (US)". Answer exactly "none" when no other company controls the vendor (for example when it is independent or itself publicly listed); give the reason in `note`, not in `value`. Use `unknown` if not found.

### `info.licence`

Which licence applies to the core product (SPDX identifier, or "proprietary")?

Format: An SPDX licence identifier, for example "AGPL-3.0-only" or "BUSL-1.1", or exactly "proprietary". Use `unknown` if not found.

## Output

Write **only** a JSON file to `data/runs/2026-12-25-knowledge-base-yd2o/answers/nextcloud-collectives--self-hosted/mistral.json` (create missing folders). No other files. Format:

```json
{
  "offering": "nextcloud-collectives--self-hosted",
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
