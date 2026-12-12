# AGENTS.md

Tech Autonomy rates software for small European organisations from facts that independent AI vendors research and verify. Decisions: `docs/v2/decisions.md`. Overview: `README.md`.

## Rules

- Facts in `data/facts/` change only through a research run (`verify-offerings` skill, `scripts/v2/finalize-run.js`). Never edit a fact value by hand.
- Never show one AI vendor another vendor's answers, earlier facts or v1 data.
- Changes to criteria, values, weights or areas in `data/method/` need Simon's approval, a version bump and a changelog entry.
- Prompt changes need a new prompt version that passes the regression cases (`data/learning/README.md`).
- Simon picks categories and tools by hand. AI may suggest candidates but does not add tools on its own.
- The site is a publishing layer: scores come from `lib/v2/scoring.js`, never from templates or hand-typed numbers.
- Run `pnpm check` before handing back. Do not commit or deploy unless Simon asks.
- `archive/v1/` is read-only reference.
