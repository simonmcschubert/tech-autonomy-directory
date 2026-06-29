---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_evidence
layout: layouts/article.njk
eyebrow: Tool Profile
title: Evidence
summary: An open-source, code-based BI tool that builds reports from SQL and Markdown in a Git repo and ships them as a fast static website, with self-hosting or a managed Evidence Cloud.
best_for: Technical data teams that want version-controlled, reproducible reports built in SQL and Markdown and deployed as a static site under their own control.
avoid_if: Business users who need to build and edit dashboards themselves without writing SQL or touching a Git repo.
permalink: false
source_ids:
  - source_evidence_overview_2026_06
seo:
  primary_query: Evidence review
  secondary_queries:
    - Evidence BI as code review
    - Evidence open source dashboard tool
    - Evidence dev self hosted
  search_intent: comparison
  target_question: Is Evidence a good BI and dashboards tool for European SMBs?
  direct_answer: >-
    Evidence is a strong fit for European SMBs with a technical data team that
    wants version-controlled, reproducible reports written in SQL and Markdown
    and deployed as a static site they fully control. It is a poor fit for
    business users who want to build dashboards without code. The real catch is
    that it is a developer workflow: someone must own Git, the build pipeline,
    and warehouse credentials.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Evidence is an open-source, MIT-licensed BI-as-code tool: you write reports
    in SQL and Markdown, commit them to Git, and Evidence builds a fast static
    website. Self-hosting keeps data in your warehouse and infrastructure, but
    it is a code workflow, not a point-and-click dashboard builder, and the
    vendor is US-based.
  follow_up_questions:
    - What is Evidence best for?
    - Is Evidence open source and self-hostable?
    - Does Evidence keep data in the EU?
    - What can an agent safely do in Evidence?
---

## Short Answer

Evidence is an open-source, "business intelligence as code" tool. Instead of dragging widgets onto a canvas, you write reports as Markdown files with embedded SQL, commit them to a Git repository, and Evidence compiles the whole thing into a fast static website. It is built by Evidence Technologies, Inc. (a US, Y Combinator-backed company) under the MIT licence, with roughly 6,500 GitHub stars and a managed Evidence Cloud alongside the free self-hostable core.

For a European SMB, the appeal is real control and reproducibility: your reports are plain text in version control, the data stays in the warehouse you already run, and a self-hosted build can live entirely in EU infrastructure. The catch is equally real. This is a developer workflow. If your analysts do not write SQL and are not comfortable with Git and a build step, Evidence will feel like a wall, not a tool.

## Best For

Technical data teams that treat analytics like software: reports reviewed in pull requests, defined in SQL, deployed through CI, and reproducible from source control. Because Evidence is a static-site generator that queries your warehouse at build time and ships pre-rendered HTML, the published reports load in milliseconds and keep serving the last good build even if a query later breaks. That resilience and the Git-native workflow are the strongest reasons to pick it over a hosted dashboard suite.

Pricing signal: the open-source core is free to self-host on Vercel, Netlify, Cloudflare Pages, GitLab/GitHub Pages, or your own infrastructure. Evidence Cloud (the managed option) starts at about $15 per user per month on the Team plan and $25 per user per month on Pro (adding SSO and SCIM), with Enterprise priced on a custom quote. AI credits are billed separately at roughly $0.01 each. The free licence keeps software cost near zero; the real cost is the engineering time to build and maintain the pipeline.

## Avoid If

Business users who expect to build and edit their own dashboards by clicking, with no SQL and no repository. Evidence deliberately has no drag-and-drop canvas, so a non-technical finance or ops team will be blocked without a developer in the loop. Avoid it, too, if you need live, interactive drill-down against the database on every page view: the default static model pre-computes pages at build time rather than querying on demand.

Setup burden is medium and developer-shaped: a Node build, warehouse credentials stored as environment variables, and a deployment target. Lock-in, by contrast, is genuinely low. Reports are portable Markdown and SQL in Git, data stays in your warehouse, and the Parquet cache is regenerated from a single `npm run sources` command, so leaving means keeping your own files.

## Agent Fit

Delegatable actions: an agent can draft new report pages from approved SQL and Markdown and open them as a pull request for review, and it can run the data-source extraction and build (`npm run sources`, `npm run build`) in CI to refresh a report. Because everything is text in Git, these actions are inspectable and revertible by design.

Human approval trigger: require a human to review and merge any pull request that changes a canonical metric definition or the SQL behind a published report, and to approve changes to warehouse credentials or the production deployment target. The blast radius is a wrong number in front of decision-makers, so a person should sign the merge.

Audit and recovery: every change is a Git commit with an author and diff, so the audit trail is your repository history and CI logs. Recovery is genuinely strong: revert the commit, rebuild, and redeploy, and the static output returns to the last known-good state. The underlying data is untouched because Evidence reads from the warehouse rather than holding the system of record.

Agent readiness verdict: adequate-to-strong for a Git-literate team. The text-in-version-control model gives an agent clean, structured surfaces, real reversibility, and a built-in audit trail — better governance primitives than most dashboard apps — but the agent must operate through Git and CI, not a button in a UI.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Evidence Technologies, Inc. is a US company (Y Combinator-backed; privacy policy lists a New York, NY address). Treat Evidence Cloud as a non-EU processor.
- **EU data region:** when self-hosted, the static site and Parquet cache live wherever you deploy, and the source data stays in your warehouse, so EU residency is your infrastructure choice. For Evidence Cloud the data region is not publicly documented, and multi-region support is an Enterprise-plan feature; confirm before committing.
- **DPA:** no public Data Processing Agreement was found at review time. Not needed for pure self-hosting where you are the controller and processor; request one in writing before using Evidence Cloud with personal data.
- **Subprocessor list:** no formal list published. The privacy policy names Stripe (payments), Mailchimp and Formcarry (mailing), and Simple Analytics (web analytics) for the website and account, but these cover the marketing/account layer, not necessarily a Cloud workload — ask for the current Cloud subprocessor list.
- **Most important diligence action:** if residency matters, self-host the static build in EU infrastructure and keep the warehouse in the EU; remember that personal data risk lives in the warehouse and in whatever the reports expose, not in the static HTML alone, so review what your published pages actually surface.

This is not legal advice and does not certify GDPR compliance. Self-hosting puts residency and access in your hands but also makes your team responsible for build credentials, warehouse security, and access reviews.

## Alternatives

- [Apache Superset](/tools/apache-superset/) — a self-hostable, point-and-click BI suite if you need analysts to build and explore dashboards in a browser without writing reports as code.
- [Cube](/tools/cube/) — a headless semantic layer if your priority is one governed metrics definition feeding many tools, rather than a published report site.
- [Metabase](/tools/metabase/) — a friendlier self-hostable option for business users who want ad-hoc questions and dashboards without Git, at the cost of Evidence's code-review and reproducibility story.
- See the [scoring methodology](/methodology/) behind these judgments.
