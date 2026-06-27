# Design System

## Design Intent

The product should feel like a trustworthy research tool for operators: calm, precise, fast, and opinionated. It should look more like a well-edited data product than a marketing site.

The interface should help readers compare options quickly, understand trade-offs, and trust the scoring method. Decoration should be minimal. Clarity is the brand.

## Inherited Foundation

This design system is based on the shared businessOS core design system:

- Functional, modern, direct, simple
- Whitespace over decoration
- Type-driven hierarchy
- Strong orange accent used sparingly
- Neutral, evidence-aware tone
- Clear trade-offs, assumptions, and sources

## Product Expression

Use the Core foundation with the **Strong** expression palette.

| Token | Hex | Use |
|---|---|---|
| accent_1 | #F04A00 | Primary action, active state, key emphasis |
| accent_2 | #E4B62C | Caution, partial fit, review-needed signals |
| accent_3 | #DC1F26 | Avoid, high-risk, outdated signals |

The product should still read mostly neutral. Accents are signals, not decoration.

## Color Tokens

Use semantic CSS variables in implementation. Components should reference semantic tokens, not raw hex values.

```css
:root {
  --color-bg: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-surface-muted: #F5F5F5;
  --color-border: #E0E0E0;
  --color-border-strong: #ACACAC;

  --color-text: #18181B;
  --color-text-muted: #333333;
  --color-text-subtle: #666666;

  --color-accent: #F04A00;
  --color-caution: #E4B62C;
  --color-risk: #DC1F26;

  --color-focus: #F04A00;
}
```

### Color Rules

- Default page background: #FAFAFA
- Default content surface: #FFFFFF
- Default text: #18181B
- Default borders: #E0E0E0
- Use #F04A00 for active navigation, primary buttons, links on hover, and one key highlight per page.
- Do not use orange as a large background behind body text.
- Do not rely on color alone for scores, warnings, or recommendations.
- Tables should remain mostly neutral; use accent only for selected or recommended states.

## Typography

Use system fonts only for performance.

```css
:root {
  --font-sans: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
```

### Type Scale

Keep the type scale compact and stable. Do not scale font sizes with viewport width.

| Token | Size | Line Height | Use |
|---|---:|---:|---|
| text-xs | 0.8125rem | 1.4 | Metadata, labels, table notes |
| text-sm | 0.9375rem | 1.5 | Dense UI, filters, badges |
| text-base | 1rem | 1.65 | Body copy |
| text-lg | 1.125rem | 1.55 | Lead copy |
| h3 | 1.25rem | 1.3 | Card and section headings |
| h2 | 1.625rem | 1.25 | Page sections |
| h1 | 2.25rem | 1.1 | Page title |

### Type Rules

- Use font-weight 650 or 700 for headings.
- Use font-weight 400 for body.
- Use font-weight 600 for labels and table headers.
- Letter spacing is 0.
- Prefer short, direct headings over clever copy.

## Layout

The product is a reading and comparison interface, not a landing page.

```css
:root {
  --max-page-width: 1180px;
  --max-reading-width: 72ch;
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
}
```

### Layout Rules

- Use a max page width around 1180px.
- Use 72ch max width for long-form editorial content.
- Directory, comparison, and table pages may use the full page width.
- Prefer full-width bands and simple constrained sections over decorative cards.
- Do not nest cards inside cards.
- Keep comparison tables readable on mobile with horizontal scrolling when necessary.

## Radius, Borders, and Shadows

Flat is the default.

```css
:root {
  --radius-sm: 4px;
  --radius-md: 8px;
  --border: 1px solid #E0E0E0;
  --shadow-focus: 0 0 0 3px rgba(240, 74, 0, 0.18);
}
```

Rules:

- Use 4px radius for badges, inputs, and chips.
- Use 8px radius for buttons and tool cards.
- Avoid large rounded containers.
- Avoid decorative shadows. Use borders for structure.
- Use focus rings consistently for keyboard navigation.

## Core Components

### Header

Purpose: orient users and expose the main product surfaces.

Required links:

- Tools
- Categories
- Comparisons
- Alternatives
- Stacks
- Methodology

Rules:

- Keep the header compact.
- Use text links, not icon-only navigation.
- Highlight the active section with accent_1.

### Breadcrumbs

Use breadcrumbs on all nested content pages.

Example:

`Tools / CRM / HubSpot CRM`

### Tool Card

Purpose: scan a tool in a list.

Minimum content:

- Tool name
- Category
- One-sentence best-for
- Key badges: directory rating, complexity, lock-in, last reviewed
- Link to profile

Do not overload cards with every score. Use cards for selection; use profiles for detail.

### Score Badge

Purpose: show a score with meaning.

Format:

`Directory rating: 3/5 - usable with caveats`

Rules:

- Always pair number with label.
- Never use color alone.
- Use neutral styling by default.
- Use accent only for a page's recommended option.

### Comparison Table

Purpose: support decisions, not feature dumping.

Recommended columns:

- Dimension
- Tool A
- Tool B
- Practical take

Rules:

- Keep row labels short.
- Include a recommendation summary before the table.
- Make tables horizontally scrollable on small screens.
- Avoid checkmark-only rows without context.

### Recommendation Callout

Purpose: state the answer clearly.

Use for:

- Best overall for a context
- Best low-complexity option
- Avoid-if warning
- Privacy/GDPR caveat

Rules:

- Use plain language.
- Include the context of the recommendation.
- Link to supporting profile or source.

### Source List

Purpose: make claims auditable.

Every tool profile should expose:

- Last reviewed date
- Source links
- Commercial disclosure if relevant

### Filter Bar

Purpose: help users narrow tool lists.

Initial filters:

- Category
- Use case
- Directory rating
- Self-hostable
- Open source
- Complexity
- Pricing model

Rules:

- Filters should be usable without account state.
- Filters should degrade gracefully without JavaScript where practical.

## Page Patterns

### Tool Profile

Order:

1. Tool name and summary
2. Recommendation: best for / avoid if
3. Score summary
4. Practical analysis
5. GDPR, hosting, and data notes
6. Pricing and complexity notes
7. Alternatives and comparisons
8. Sources and review metadata

### Category Page

Order:

1. Direct answer
2. Best options by use case
3. Comparison table
4. Tool list with filters
5. Buying criteria
6. Related guides and comparisons

### Comparison Page

Order:

1. Direct recommendation
2. Who should choose which tool
3. Decision table
4. Trade-off analysis
5. Alternatives
6. Sources and review metadata

## Content Tone

Use direct, evidence-aware language.

Good:

- "Choose Pipedrive if you need a simple sales pipeline and low setup burden."
- "HubSpot is stronger when CRM, forms, email, and reporting should live in one system."
- "This is a weak fit if strict EU-only hosting is non-negotiable."

Avoid:

- Hype
- Vague superlatives
- Vendor-style marketing claims
- Clever phrasing that hides the recommendation

## Accessibility

Minimum standard:

- WCAG AA contrast
- Keyboard-visible focus states
- Semantic HTML landmarks
- Real table markup for comparisons
- Form labels for filters
- No information communicated by color alone
- Reduced-motion support if animation is added

## Implementation Notes

- Use custom CSS properties for tokens.
- Keep component CSS small and explicit.
- Prefer semantic HTML over component abstraction.
- Use SVG icons only when they add clarity.
- Avoid icon-only controls unless the label is visible or accessible.
- Keep pages useful without JavaScript.
