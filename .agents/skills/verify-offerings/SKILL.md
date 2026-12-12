---
name: verify-offerings
description: Research and verify Tech Autonomy facts for one or more tool offerings with independent AI vendors run through T3 Code (Claude and GPT by default, plus the latest Mistral Large when available), then check every quote, decide each fact by agreement and publish the facts. Use when asked to check, verify, research or re-check tools, offerings or a category, or to run the pilot.
---

# Verify offerings

Facts on Tech Autonomy are researched and verified by AI only. Independent AI vendors answer the same brief, a script checks every quote against its page, and a fact is published only when the vendors agree (`data/method/method.yaml`, `consensus`). This skill runs one such round. Every model runs as a T3 Code child task.

## Preconditions

- Run inside T3 Code: the T3 tools `orchestrator_capabilities` and `delegate_task` must be available. If they are not, stop and say so. Do not fall back to answering the questions yourself.
- The offerings exist in `data/tools/*.yaml`, and `pnpm v2:validate` passes.
- Dependencies are installed (`pnpm install --frozen-lockfile`).

## Steps

1. **Pick the models.** Call `orchestrator_capabilities` once. Choose the newest flagship model per vendor:
   - `claude`: a `claudeAgent` provider instance, the newest Claude Opus model.
   - `openai`: the `codex` provider, the newest GPT model (prefer the one marked favorite).
   - `mistral`: a provider whose display name is Mistral, the newest Mistral Large model. Include it only if the provider is listed without constraints and `canRunChildTask` is true.
   Vendors are `claude,openai`, plus `mistral` when available. Never run fewer than two vendors. Keep the mapping `{vendor: model id}` for step 5.

2. **Prepare the run.**
   ```sh
   node scripts/v2/prepare-run.js --vendors claude,openai[,mistral] --category <category>   # or: <offering-id> ...
   ```
   The script prints `run_id`, `run_dir` and the `jobs` list. Each job has a vendor, a brief file and the output file the vendor must write.

3. **Dispatch every job** with `delegate_task`, one job per call:
   - `target`: the provider instance and model from step 1. Set high reasoning effort where the provider offers it (`effort: high` for Claude, `reasoningEffort: high` for Codex, `thinking: high` for Mistral).
   - `role`: `research`. `isolation`: `shared`. `mode`: `async`.
   - `title`: `TA verify <offering> (<vendor>)`.
   - `task`: `Read the research brief at <brief_path> and follow it exactly. Work independently: do not read any other file in this repository. Write only the JSON file named in the brief.`
   Keep at most 9 jobs running at once; start the next job when one completes. Do not poll: completion notifications wake this thread.

4. **Collect.** When all jobs have finished, check that each `output_path` exists and is valid JSON. Re-dispatch a job once if its file is missing or invalid. If it fails again, continue without it; `finalize-run.js` reports the gap, and a fact then needs agreement from the remaining vendors.

5. **Finalize** with the model mapping from step 1:
   ```sh
   node scripts/v2/finalize-run.js <run-id> --models '{"claude":"<id>","openai":"<id>","mistral":"<id>"}'
   ```
   This checks every quote against its page, decides each fact, writes `data/facts/<offering>.yaml` and `data/runs/<run-id>/report.md`.

6. **Archive the evidence pages** at the Internet Archive. The script starts at most one save every 15 seconds. Use small batches of related offerings for long runs, start the command in the background and wait for it to finish before reporting. After an interruption use `--resume` to look up snapshots from the check date before resubmitting pages.
   ```sh
   node scripts/v2/archive-sources.js <offering-id> ...
   ```

7. **Validate.** Run `pnpm v2:validate && pnpm test`. Fix data problems the validator finds. Never edit a fact value by hand. Before publication, replace the local checkout prefix in each completed brief's output path with a repository-relative path. Leave the research text, raw answers and quote checks intact.

8. **Report** to the user from `report.md`: per offering the counts of agreed, unresolved and no-evidence facts, the area scores, and how many quotes each vendor got found or not found. Name the unresolved fields. Do not commit unless the user asks.

## Rules

- Never change a published fact by hand. Facts change only through a run.
- Never give a vendor another vendor's answers, the v1 data or earlier facts. Independence is what makes agreement meaningful.
- Prompt changes follow `data/learning/README.md`: a new prompt version must pass the regression cases before it is used. Changes to criteria, values or weights need Simon's approval.

## Runner contract

A runner receives `(vendor, model, brief_path, output_path)` and must make the model write the answer JSON described in the brief to `output_path`. T3 Code is the only runner today (steps 1–4). A CLI or API runner can replace steps 1–4 without changing the brief, the quote check or the consensus rules.
