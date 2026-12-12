# Learning loop

The fact-checking system improves from its own errors. Decided on 2026-12-06 (docs/v2/decisions.md):

- The AI may change its research prompts and extraction rules itself, but only when the new version passes the regression cases in this folder.
- Changes to criteria, values or weights are method changes and need Simon's approval.
- Every change is logged in `changelog.yaml` and is public.

## Files

- `cases.yaml`: regression cases. Each case is a fact the system once got wrong or could not settle, with the correct answer and its source: `{ id, offering, field, expected_value, source_url, quote, origin: golden_set | dispute | re_audit, added }`.
- `changelog.yaml`: prompt and rule versions with date, reason and regression result.

## Where cases come from

1. **Golden set:** Simon confirms about 100 CRM facts once (`data/golden/`). Every published fact that contradicts the golden set becomes a case.
2. **Disputes:** a dispute that a re-check upholds (the published fact was wrong) becomes a case.
3. **Re-audits:** a later run that overturns an earlier agreed fact becomes a case.

## Status

Not automated yet. The case format is fixed; the regression runner and the automatic prompt update come after the CRM pilot (see docs/v2/decisions.md, open work).
