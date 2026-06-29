---
status: online
content_type: tool_profile
tags:
  - toolContent
entity_id: tool_docker
layout: layouts/article.njk
eyebrow: Tool Profile
title: Docker
summary: The de facto container standard. The open-source engine is free and runs entirely on your own infrastructure; Docker Desktop and Docker's cloud services are a separate, US-hosted, paid layer with a clear licensing cliff.
best_for: Technical European SMBs standardizing how they package, ship, and self-host applications, using the open-source engine on infrastructure they control.
avoid_if: Teams with no one accountable for hosting, patching, and backup, or who expect a finished managed platform rather than a build-and-run toolchain.
permalink: false
source_ids:
  - source_docker_overview_2026_06
seo:
  primary_query: Docker review
  secondary_queries:
    - Docker open source review
    - Docker for small business
    - Docker self hosted
  search_intent: comparison
  target_question: Is Docker a good infrastructure hosting tool for European SMBs?
  direct_answer: >-
    Docker is worth standardizing on for technical European SMBs that self-host
    applications: the open-source engine is Apache-2.0, free, and runs on
    infrastructure you control, so workload residency is your choice. The real
    catch is the split between the free engine and Docker's paid, US-hosted
    cloud services, plus the Docker Desktop licence cliff at 250 employees or
    US $10M revenue.
  schema_type: SoftwareApplication
  last_updated: 2026-06-29
aeo:
  answer_summary: >-
    Docker is the de facto container standard. The open-source engine is free,
    Apache-2.0 licensed, and self-hosted, so you control where workload data
    sits. Docker Desktop and Docker's cloud (Hub, Build Cloud, Scout) are a
    paid, US-hosted layer with a public DPA, and Docker Desktop needs a
    subscription once you pass 250 employees or US $10M revenue.
  follow_up_questions:
    - Is Docker free for small businesses?
    - Where does Docker store data, and is it in the EU?
    - What is the difference between the Docker engine and Docker Desktop?
    - What can an agent safely do with Docker?
---

## Short Answer

Docker is the de facto standard for packaging an application and everything it needs into a container that runs the same way on a laptop, a CI runner, and a production server. For a European SMB, the appeal is concrete: the open-source engine (the Moby project, Apache-2.0, first released in 2013) is free and runs entirely on infrastructure you choose, so where your workload data lives is your decision, not a vendor's. Adoption is not in doubt — Docker Hub reports hundreds of billions of image pulls, and containers are the assumed baseline for modern self-hosting.

The catch is that "Docker" is two things. The free engine you run yourself is one. Docker's commercial layer — Docker Desktop, Docker Hub, Build Cloud, Scout — is a separate, US-hosted product with its own pricing and a licensing cliff. Most teams confuse the two and get surprised by a bill.

## Best For

Technical European SMBs that want to standardize how they build, ship, and self-host applications. Docker shines when someone on the team can own infrastructure, document where personal data sits, and keep restore procedures boring enough to actually test. If you already run [CapRover](/tools/caprover/), [Dokku](/tools/dokku/), or a plain VPS, Docker is almost certainly the runtime underneath, so adopting it formally just makes existing practice explicit.

Pricing signal: the open-source Docker Engine is free with no seat cost. Docker's subscriptions cover Docker Desktop and cloud features — Personal is free for one user, Pro is $9/user/month billed annually, Team is $15/user/month (adds audit logs and role-based access), and Business is $24/user/month (adds SSO, SCIM, and hardened Desktop). Crucially, Docker Desktop requires a paid subscription once your organization passes 250 employees or US $10M annual revenue. The engine on a Linux server does not; Docker Desktop on developer machines does.

## Avoid If

Teams with no one clearly accountable for hosting, security patching, access reviews, and restore testing. Unmanaged self-hosting can create more risk than a well-governed SaaS, and Docker hands you a runtime, not an operations team. Also avoid treating it as a finished platform: Docker packages and runs containers, but orchestration, networking, secrets, and backups are still your design problem (or a job for a layer like Kubernetes or a PaaS on top).

Setup burden is low for a single host with Compose and rises with scale, networking, and persistent state. Lock-in, by contrast, is genuinely low: images are OCI-standard, Dockerfiles and Compose files are plain text, and everything moves to another registry or runtime. The real portability risk is not Docker itself but the volumes holding your durable data — there is no one-click account export, so you back those up yourself.

## Agent Fit

Delegatable actions: an agent can build and tag images from a reviewed Dockerfile and push them to a staging registry, and it can run containerized tasks or test suites in an isolated, disposable environment where a bad run costs nothing. The Docker Engine API, CLI, and the Docker MCP Toolkit (300+ verified, signed, containerized MCP servers with managed OAuth credentials) give an agent clean, scriptable surfaces for exactly this kind of work.

Human approval trigger: require a person before an agent deploys to production, pushes to a public or shared registry, or touches a container holding persistent volumes with real data. Image building is cheap and reversible; production rollout and data-bearing containers are where a silent incident hides.

Audit and recovery: on Team and Business plans, Docker Hub keeps audit logs of organization activity, and registry tags let you pin and roll back to a known-good image. After a questionable run, identify which images and containers changed, redeploy the previous tagged image, restore any affected volume from your own backup, and narrow the agent's registry and host credentials before re-enabling it. Recovery quality depends on your backup discipline, not on a Docker guarantee.

Agent readiness verdict: strong for build, test, and registry workflows — Docker offers first-class API, CLI, sandboxing, and MCP surfaces — but only adequate for production deployment, because permission granularity and rollback ultimately live in your own infrastructure and orchestration, not in the engine.

## GDPR And Data Handling

- **Vendor jurisdiction:** United States. Docker, Inc. is incorporated in Delaware and headquartered in Palo Alto, California, and is certified under the EU-U.S. Data Privacy Framework. The open-source engine itself is the Apache-2.0 Moby project, with no vendor relationship attached when you self-run it.
- **EU data region:** for the self-run engine, residency is entirely your infrastructure choice. For Docker's cloud services (Hub, Build Cloud, Scout), data is hosted in the US on AWS (North Virginia) and GCP, with no documented EU-only region — treat the SaaS as US-hosted.
- **DPA:** public. Docker publishes a Data Processing Agreement (EU/UK SCC-based, last updated January 2026) and offers signed terms plus a Trust Center to subscription customers. Not needed for pure self-hosting where you are the controller.
- **Subprocessor list:** public, at docker.com/trust/privacy, naming AWS, Google, Cloudflare, Salesforce, Auth0/Okta, Snowflake, and (for AI features) Anthropic and OpenAI, alongside Docker's own EU entities (Netherlands, France, Germany). The page is updated without a fixed advance-notice window, so monitor it rather than assuming notification.
- **Most important diligence action:** decide which side of the line each workflow sits on. Self-hosting the engine keeps personal data in your EU infrastructure; the moment you push images, code, or telemetry to Docker Hub or Scout, you are using a US processor, so review the DPA and subprocessor list before that data leaves your servers.

This is not legal advice and does not certify GDPR compliance, security, or sovereignty. Self-hosting puts residency and access in your hands but makes your team responsible for patching, backups, and access reviews.

## Alternatives

- [CapRover](/tools/caprover/) — an open-source, self-hostable PaaS that runs on top of Docker if you want one-command app deployment, networking, and a web UI rather than assembling the toolchain by hand.
- [Dokku](/tools/dokku/) — a lighter, Git-push-to-deploy PaaS over Docker for small teams that want a Heroku-style flow on their own server.
- [Ansible](/tools/ansible/) — complementary rather than competing: use it to provision and configure the hosts your Docker workloads run on.
- See the [scoring methodology](/methodology/) behind these judgments.
