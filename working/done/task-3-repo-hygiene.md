# Task 3: Repo Hygiene

## Goal

Fix the small correctness/hygiene issues that erode trust in the repo and add a
cheap CI guard around the validation work already invested.

## Findings & Checklist

1. **Broken README link**
   - `README.md:21` links to `[Build Plan](project/mvp-plan.md)`, but there is
     no `project/` directory. The plan now lives at `working/mvp-plan.md`.
   - Fix the link target (or relocate the file to match the link).

2. **Malformed `.gitignore` node_modules block**
   - Current block has contradictory `!node_modules/` un-ignores followed by
     re-ignores, plus double-slash `_site//node_modules/` entries. It works by
     accident.
   - Reduce to plain, intentional rules: `node_modules/`, `_site/`, `.DS_Store`,
     `.env*`, `npm-debug.log*`.

3. **No CI**
   - There is a solid `npm run check` (validate + build) but no
     `.github/workflows/` running it.
   - Add a workflow that runs `npm ci && npm run check` on push and PR.

4. **Decide on untracked working files**
   - `.agents/` (the `create-directory-content` skill) and
     `working/*.md` task files are currently untracked.
   - Decide per path whether each belongs in the repo or in `.gitignore`, and
     commit that decision.

## Acceptance Criteria

- All links in `README.md` resolve to existing files.
- `.gitignore` is minimal and intentional; `git status` shows no accidental
  `node_modules` or `_site` tracking.
- CI runs `npm run check` on every push and PR and is green.
- No ambiguous untracked files remain at the repo root or in `working/`.
