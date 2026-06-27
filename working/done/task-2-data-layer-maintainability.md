# Task 2: Data-Layer Maintainability

## Goal

Remove the silent-drift hazards in the data layer so adding or renaming an
entity can't quietly desync rendering, validation, and client-side filtering.

## Why

The directory's durable asset is its structured data. Two places independently
hardcode the entity model, and the client filter couples to DOM attributes by
string-munging — both fail silently rather than erroring.

## Findings

1. **Duplicated entity folder list + loader.**
   - `src/_data/directory.js` (`folders`) and `scripts/validate-data.js`
     (`entityDirs`) each list the entity folders and reimplement nearly
     identical YAML-directory reading.
   - Adding an entity requires editing both; forgetting one means data renders
     without validation, or validates without rendering.

2. **Fragile filter-to-dataset coupling.**
   - `src/assets/js/tools-directory.js:85` maps a filter id to a `data-*`
     attribute via `filter.id.replace(/_([a-z])/...)` camelCasing.
   - Renaming a filter id silently stops score matching with no error anywhere.

## Implementation Checklist

1. Single source of truth for entities
   - Extract a shared module (e.g. `src/_data/_entities.js`) exporting the
     folder list and a `readYamlDir(dir)` helper.
   - Import it in both `src/_data/directory.js` and
     `scripts/validate-data.js`; delete the duplicated copies.
   - Keep the per-entity required-fields map in the validator, keyed off the
     shared folder list.

2. Make the filter/dataset contract explicit
   - Add an explicit `dataset_key` (or equivalent) field to score-type filter
     definitions in `toolFilters.yaml`, or document the implicit mapping with a
     comment at `tools-directory.js:85`.
   - Extend `scripts/validate-data.js` to assert every filter's source
     field/dataset key resolves, so a rename fails the build instead of the UI.

## Acceptance Criteria

- Entity folders are declared in exactly one place; `npm run check` still
  passes.
- Adding a new entity folder requires editing one file.
- A renamed/mistyped filter id surfaces as a validation error, not a silent
  no-match in the browser.
