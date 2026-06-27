# EU SMB Workspace Tooling Directory

A practical software stack decision guide for European SMBs.

The product helps founders, operators, RevOps owners, and small-team IT generalists choose CRM, automation, knowledge management, AI, and workspace tooling with clear trade-offs around GDPR, EU fit, implementation complexity, automation, AI readiness, lock-in, and cost.

It is not a generic software directory. It is a structured decision system: tool data, editorial judgment, comparisons, and stack recommendations in one lightweight website.

## Core Direction

- English first, German second.
- One website, not separate directory and content properties.
- Static, ultrafast, and low-maintenance by default.
- Directory data is the durable asset; content is the distribution layer.
- Recommendations must be opinionated, sourced, and explainable.

## Hosting

This app is structured for [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). See [Deployment](docs/deployment.md) for the build command and output directory.

## Documentation

- [Product](docs/product.md) - product concept, audience, boundaries, language strategy
- [Data Model](docs/data-model.md) - durable entities and relationships
- [Content Model](docs/content-model.md) - page types, routes, and content contracts
- [Strategy](docs/strategy.md) - positioning, acquisition, monetization, risks
- [Design System](docs/design-system.md) - minimal visual and UI foundation
- [Tech Stack](docs/tech-stack.md) - technical principles and stack choice
- [Build Plan](docs/implementation-plan.md) - sequencing, validation, and future additions
- [Competition](docs/research/competition.md) - adjacent products and differentiation
