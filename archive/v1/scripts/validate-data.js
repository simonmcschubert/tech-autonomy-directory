const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { entityFolders, readYamlDir } = require("../lib/entities");
const { computeRating, OVERRIDE_LIMIT } = require("../lib/rating");

const root = path.join(process.cwd(), "src", "_data");
const contentRoot = path.join(process.cwd(), "src", "content");

// Required fields per entity. Keys must stay in lockstep with the shared
// entityFolders list (asserted below) so reading and validation never drift.
const requiredFieldsByEntity = {
  vendors: ["id", "name", "website_url"],
  tools: ["id", "vendor_id", "name", "slug", "status", "primary_category_id", "homepage_url", "license", "launch_year", "non_profit_discount", "adoption"],
  categories: ["id", "name", "slug", "buyer_question"],
  capabilities: ["id", "name", "capability_group"],
  "use-cases": ["id", "name", "category_ids", "segment_ids"],
  segments: ["id", "name"],
  scorecards: ["id", "entity_type", "entity_id", "context", "review_id", "scores"],
  sources: ["id", "source_type", "title", "url", "publisher", "accessed_at", "applies_to", "claim_types"],
  reviews: ["id", "entity_type", "entity_id", "reviewed_at", "review_status", "source_ids"],
  stacks: ["id", "name", "segment_id", "use_case_ids", "recommendations"],
  "agent-workflows": ["id", "status", "name", "slug", "segment_id", "use_case_id", "trigger", "required_surfaces", "recommended_tools", "delegation_boundary", "failure_modes"],
  comparisons: ["id", "tool_ids", "category_id", "primary_question", "recommended_for"],
  disclosures: ["id", "entity_type", "entity_id", "disclosure_type", "status"]
};

function fail(message) {
  errors.push(message);
}

const errors = [];
const data = {};
const toolFiltersPath = path.join(root, "toolFilters.yaml");
const toolFilters = fs.existsSync(toolFiltersPath)
  ? yaml.load(fs.readFileSync(toolFiltersPath, "utf8")) || {}
  : {};

// Guard against the required-fields map and the shared folder list diverging.
for (const folder of entityFolders) {
  if (!requiredFieldsByEntity[folder]) {
    fail(`validate-data.js: entity folder "${folder}" has no required-fields entry`);
  }
}
for (const folder of Object.keys(requiredFieldsByEntity)) {
  if (!entityFolders.includes(folder)) {
    fail(`validate-data.js: required-fields entry "${folder}" is not a known entity folder`);
  }
}

for (const dirName of entityFolders) {
  data[dirName] = readYamlDir(path.join(root, dirName), { attachFile: true });
}

for (const [dirName, requiredFields] of Object.entries(requiredFieldsByEntity)) {
  for (const item of data[dirName]) {
    for (const field of requiredFields) {
      if (typeof item[field] === "undefined" || item[field] === null || item[field] === "") {
        fail(`${item.__file}: missing required field "${field}"`);
      }
    }
  }
}

const scoredToolIds = new Set(
  data.scorecards
    .filter((scorecard) => scorecard.entity_type === "tool")
    .map((scorecard) => scorecard.entity_id)
);
for (const tool of data.tools) {
  if (tool.published !== false && !scoredToolIds.has(tool.id)) {
    fail(`${tool.__file}: published tools must have a scorecard before they render publicly`);
  }
}

const ids = new Map();
for (const [dirName, items] of Object.entries(data)) {
  for (const item of items) {
    if (!item.id) continue;
    if (ids.has(item.id)) {
      fail(`${item.__file}: duplicate id "${item.id}" also found in ${ids.get(item.id)}`);
    }
    ids.set(item.id, item.__file);
  }
}

const filterTypes = new Set(["multi_select", "boolean", "tri_state", "minimum_score", "maximum_score"]);
const filterSourceEntities = new Set(["tool", "vendor", "scorecard"]);
const filterIds = new Map();
const licenseValues = new Set([
  "proprietary",
  "MIT",
  "Apache-2.0",
  "GPL-2.0-only",
  "GPL-2.0-or-later",
  "GPL-3.0-only",
  "GPL-3.0-or-later",
  "LGPL-2.1-only",
  "LGPL-2.1-or-later",
  "LGPL-3.0-only",
  "LGPL-3.0-or-later",
  "AGPL-3.0-only",
  "AGPL-3.0-or-later",
  "BSD-2-Clause",
  "BSD-3-Clause",
  "0BSD",
  "ISC",
  "MPL-2.0",
  "OSL-3.0",
  "EPL-2.0",
  "EUPL-1.2",
  "CDDL-1.0",
  "CDDL-1.1",
  "Artistic-2.0",
  "Zlib",
  "Unlicense",
  "CC0-1.0",
  "MSCL-1.0 (Monospace Sustainable Core License; source-available, FCL-derived, converts to GPLv3 four years after each release; replaced the Business Source License in v12, May 2026)",
  "OLDAP-2.8",
  "Open WebUI License (BSD-3-Clause + branding clause)",
  "Sustainable Use License (fair-code; AGPL-3.0 through v0.300.x)"
]);
const availabilityValues = new Set([true, false, "partial", "unknown"]);
const operabilityValues = new Set([true, false, "unknown", "none", "weak", "partial", "strong"]);
const dpaStatusValues = new Set(["public", "on_request", "not_found", "unknown"]);
const subprocessorStatusValues = new Set(["public", "on_request", "partial", "not_found", "unknown"]);
const exportDepthValues = new Set(["none", "basic", "standard", "strong", "unknown"]);
const recoverySignalValues = new Set(["none", "weak", "partial", "strong", "unknown"]);
const automationSurfaces = new Set([
  "actions",
  "agent_bots",
  "agents",
  "ansible",
  "api",
  "apps_engine",
  "bots",
  "browser_only",
  "cli",
  "config_as_code",
  "database",
  "events_api",
  "git",
  "graph_connectors",
  "iframe_api",
  "make",
  "mcp",
  "n8n",
  "native_workflows",
  "plugins",
  "rest_api",
  "slash_commands",
  "ssh",
  "terraform",
  "webdav",
  "webhooks",
  "zapier"
]);
const adoptionSignals = new Set(["unknown", "niche", "growing", "established", "mainstream", "enterprise_standard"]);
const contentStatuses = new Set(["draft", "online", "archive"]);
const supportedSchemaTypes = new Set(["Article", "FAQPage", "HowTo", "SoftwareApplication"]);
const majorContentTypes = new Set(["alternative", "category_guide", "comparison", "guide", "stack"]);
const requiredScoreDimensions = [
  "directory_rating",
  "gdpr_conformity",
  "agent_readiness",
  "agent_governance",
  "agent_actionability",
  "agent_recovery",
  "modern_ui",
  "ease_of_use",
  "complexity",
  "lock_in_risk",
  "costs"
];

// Filter ids are a contract with src/assets/js/tools-directory.js, which
// dispatches on filter.id. Non-score filters are handled by explicit branches
// there (this set must mirror them); score filters derive a data-* attribute
// and scorecard dimension from their id, so the id must be a real score
// dimension. Renaming or mistyping a filter id therefore fails here instead of
// silently matching nothing in the browser.
const scoreFilterTypes = new Set(["minimum_score", "maximum_score"]);
const clientHandledFilterIds = new Set([
  "category",
  "team_size",
  "launch_year",
  "non_profit_discount",
  "free_plan",
  "adoption_signal",
  "vendor_region",
  "eu_presence",
  "hosting_model",
  "hosting_region",
  "license",
  "open_source",
  "self_hosting",
  "dpa_status",
  "subprocessor_status",
  "export_depth",
  "backup_recovery_signal",
  "api_access",
  "webhook_support",
  "automation_surfaces",
  "audit_logs"
]);

for (const group of toolFilters.filter_groups || []) {
  if (!group.id) fail("src/_data/toolFilters.yaml: filter group is missing an id");
  if (!group.label) fail(`src/_data/toolFilters.yaml: filter group "${group.id || "unknown"}" is missing a label`);
  if (!Array.isArray(group.filters) || group.filters.length === 0) {
    fail(`src/_data/toolFilters.yaml: filter group "${group.id || "unknown"}" must include filters`);
    continue;
  }

  for (const filter of group.filters) {
    if (!filter.id) fail(`src/_data/toolFilters.yaml: filter in group "${group.id}" is missing an id`);
    if (!filter.label) fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" is missing a label`);
    if (!filterTypes.has(filter.type)) {
      fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" has unsupported type "${filter.type}"`);
    }
    if (filter.id) {
      if (filterIds.has(filter.id)) {
        fail(`src/_data/toolFilters.yaml: duplicate filter id "${filter.id}" also found in group "${filterIds.get(filter.id)}"`);
      }
      filterIds.set(filter.id, group.id);
    }
    if (!filter.source || !filterSourceEntities.has(filter.source.entity) || !filter.source.field) {
      fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" must include a supported source entity and field`);
    }
    if (filter.id) {
      if (scoreFilterTypes.has(filter.type)) {
        if (!requiredScoreDimensions.includes(filter.id)) {
          fail(`src/_data/toolFilters.yaml: score filter "${filter.id}" must use a known score dimension as its id (${requiredScoreDimensions.join(", ")})`);
        }
        const expectedField = `scores.${filter.id}.value`;
        if (filter.source && filter.source.field !== expectedField) {
          fail(`src/_data/toolFilters.yaml: score filter "${filter.id}" must source "${expectedField}", not "${filter.source.field}"`);
        }
      } else if (!clientHandledFilterIds.has(filter.id)) {
        fail(`src/_data/toolFilters.yaml: filter "${filter.id}" has no handler in tools-directory.js; add a branch there and to clientHandledFilterIds, or use a score-type filter`);
      }
    }
    if (!Array.isArray(filter.options) || filter.options.length === 0) {
      fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" must include options`);
      continue;
    }

    const optionValues = new Set();
    for (const option of filter.options) {
      if (typeof option.value === "undefined" || option.value === null || option.value === "") {
        fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" has an option without a value`);
      }
      if (!option.label) {
        fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" has an option without a label`);
      }
      const optionValueKey = String(option.value);
      if (optionValues.has(optionValueKey)) {
        fail(`src/_data/toolFilters.yaml: filter "${filter.id || "unknown"}" has duplicate option value "${optionValueKey}"`);
      }
      optionValues.add(optionValueKey);
    }
  }
}

if (!Array.isArray(toolFilters.filter_groups) || toolFilters.filter_groups.length === 0) {
  fail("src/_data/toolFilters.yaml: missing filter_groups");
}

function requireId(item, field) {
  const value = item[field];
  if (value && !ids.has(value)) {
    fail(`${item.__file}: "${field}" references missing id "${value}"`);
  }
}

function requireIdList(item, field) {
  const values = item[field] || [];
  if (!Array.isArray(values)) {
    fail(`${item.__file}: "${field}" must be a list`);
    return;
  }
  for (const value of values) {
    if (!ids.has(value)) {
      fail(`${item.__file}: "${field}" references missing id "${value}"`);
    }
  }
}

function requireKnownId(file, field, value) {
  if (value && !ids.has(value)) {
    fail(`${file}: "${field}" references missing id "${value}"`);
  }
}

function readMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) return readMarkdownFiles(fullPath);
    if (!entry.isFile() || !entry.name.endsWith(".md")) return [];

    return [fullPath];
  });
}

function countWords(value) {
  return String(value || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function validateSeoAeoContract(file, contentType, seo = {}, aeo = {}) {
  const requiredSeoFields = [
    "primary_query",
    "secondary_queries",
    "search_intent",
    "target_question",
    "direct_answer",
    "schema_type",
    "last_updated"
  ];
  for (const field of requiredSeoFields) {
    if (typeof seo[field] === "undefined" || seo[field] === null || seo[field] === "" || (Array.isArray(seo[field]) && seo[field].length === 0)) {
      fail(`${file}: online ${contentType} content must include seo.${field}`);
    }
  }
  if (seo.schema_type && !supportedSchemaTypes.has(seo.schema_type)) {
    fail(`${file}: seo.schema_type must be one of ${Array.from(supportedSchemaTypes).join(", ")}`);
  }
  const directAnswerWords = countWords(seo.direct_answer);
  if (seo.direct_answer && (directAnswerWords < 40 || directAnswerWords > 80)) {
    fail(`${file}: seo.direct_answer should be 40-80 words, found ${directAnswerWords}`);
  }
  if (!aeo.answer_summary) {
    fail(`${file}: online ${contentType} content must include aeo.answer_summary`);
  }
  if (!Array.isArray(aeo.follow_up_questions) || aeo.follow_up_questions.length < 3) {
    fail(`${file}: online ${contentType} content must include at least 3 aeo.follow_up_questions`);
  }
}

for (const filePath of readMarkdownFiles(contentRoot)) {
  const relativePath = path.relative(process.cwd(), filePath);
  const content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/^---\n([\s\S]*?)\n---/);

  if (!match) {
    fail(`${relativePath}: missing frontmatter`);
    continue;
  }

  // Parse frontmatter defensively: malformed YAML here (e.g. an unquoted
  // scalar containing ": ") otherwise throws an uncaught YAMLException and
  // aborts the whole build with a stack trace instead of a per-file error.
  // This bites hardest on status: draft pages, whose frontmatter is still
  // parsed even though Eleventy never renders them.
  let frontmatter;
  try {
    frontmatter = yaml.load(match[1]) || {};
  } catch (error) {
    fail(`${relativePath}: invalid frontmatter YAML — ${error.message.split("\n")[0]}`);
    continue;
  }
  if (!contentStatuses.has(frontmatter.status)) {
    fail(`${relativePath}: status must be one of ${Array.from(contentStatuses).join(", ")}`);
  }

  if (frontmatter.status === "online") {
    if (majorContentTypes.has(frontmatter.content_type)) {
      validateSeoAeoContract(relativePath, frontmatter.content_type, frontmatter.seo || {}, frontmatter.aeo || {});
    }

    if (Array.isArray(frontmatter.source_ids)) {
      for (const sourceId of frontmatter.source_ids) {
        requireKnownId(relativePath, "source_ids", sourceId);
      }
    }

    const normalizedContent = content.toLowerCase();
    const visibleText = content
      .replace(match[0], "")
      .replace(/\]\([^)]+\)/g, "]")
      .replace(/\bhref=(["']).*?\1/g, "")
      .toLowerCase();
    const hasGdprComplianceClaim = /\bgdpr[- ]compliant\b|\bgdpr compliance\b/.test(visibleText);
    const hasGdprCaveat = /not legal advice|not legal certification|not as legal certification|does not certify|not certify|not a certification/.test(normalizedContent);
    if (hasGdprComplianceClaim && !hasGdprCaveat) {
      fail(`${relativePath}: GDPR compliance language must include a visible non-certification/legal-advice caveat`);
    }

    const hasSovereigntyClaim = /\bsovereign\b|\bsovereignty\b/.test(visibleText);
    const hasSovereigntyBasis = /\bcontrol\b|\bjurisdiction\b|\bdata residency\b|\bexport\b|\bportability\b|\block-in\b|\bvendor dependency\b/.test(visibleText);
    if (hasSovereigntyClaim && !hasSovereigntyBasis) {
      fail(`${relativePath}: sovereignty language must explain the practical basis such as control, jurisdiction, data residency, export, portability, or lock-in`);
    }

    const hasResilienceClaim = /\bresilient\b|\bresilience\b/.test(visibleText);
    const hasResilienceBasis = /\bexport\b|\bbackup\b|\brecovery\b|\brecover\b|\baudit\b|\brollback\b|\bportability\b/.test(visibleText);
    if (hasResilienceClaim && !hasResilienceBasis) {
      fail(`${relativePath}: resilience language must explain the practical basis such as export, backup, recovery, auditability, rollback, or portability`);
    }
  }
}

for (const tool of data.tools) {
  requireId(tool, "vendor_id");
  requireId(tool, "primary_category_id");
  requireIdList(tool, "secondary_category_ids");
  if (tool.license && !licenseValues.has(tool.license)) {
    fail(`${tool.__file}: license "${tool.license}" is not an allowed value`);
  }
  if (tool.launch_year !== "unknown" && (!Number.isInteger(tool.launch_year) || tool.launch_year < 1970 || tool.launch_year > 2100)) {
    fail(`${tool.__file}: launch_year must be a four-digit year or "unknown"`);
  }
  if (!tool.non_profit_discount || !availabilityValues.has(tool.non_profit_discount.available)) {
    fail(`${tool.__file}: non_profit_discount.available must be true, false, or "unknown"`);
  }
  if (tool.non_profit_discount?.source_id) {
    requireKnownId(tool.__file, "non_profit_discount.source_id", tool.non_profit_discount.source_id);
  }
  if (!tool.adoption || !adoptionSignals.has(tool.adoption.signal)) {
    fail(`${tool.__file}: adoption.signal must be one of ${Array.from(adoptionSignals).join(", ")}`);
  }
  if (typeof tool.adoption?.claimed_customer_count !== "undefined" && tool.adoption.claimed_customer_count !== null && (!Number.isInteger(tool.adoption.claimed_customer_count) || tool.adoption.claimed_customer_count < 1)) {
    fail(`${tool.__file}: adoption.claimed_customer_count must be a positive integer when present`);
  }
  if (tool.adoption?.source_id) {
    requireKnownId(tool.__file, "adoption.source_id", tool.adoption.source_id);
  }
  if (!tool.agent_operability) {
    fail(`${tool.__file}: missing agent_operability`);
  } else {
    const requiredOperabilityFields = [
      "api_quality",
      "webhook_support",
      "oauth_support",
      "granular_permissions",
      "audit_logs",
      "sandbox_environment",
      "bulk_actions",
      "reversible_actions",
      "structured_data_quality",
      "natural_language_interface",
      "mcp_support"
    ];
    for (const field of requiredOperabilityFields) {
      if (!operabilityValues.has(tool.agent_operability[field])) {
        fail(`${tool.__file}: agent_operability.${field} must be one of ${Array.from(operabilityValues).join(", ")}`);
      }
    }
    if (!Array.isArray(tool.agent_operability.automation_surfaces) || tool.agent_operability.automation_surfaces.length === 0) {
      fail(`${tool.__file}: agent_operability.automation_surfaces must be a non-empty list`);
    } else {
      for (const surface of tool.agent_operability.automation_surfaces) {
        if (!automationSurfaces.has(surface)) {
          fail(`${tool.__file}: agent_operability.automation_surfaces includes unsupported value "${surface}"`);
        }
      }
    }
  }
  if (tool.sovereignty) {
    if (tool.sovereignty.dpa_status && !dpaStatusValues.has(tool.sovereignty.dpa_status)) {
      fail(`${tool.__file}: sovereignty.dpa_status must be one of ${Array.from(dpaStatusValues).join(", ")}`);
    }
    if (tool.sovereignty.subprocessor_status && !subprocessorStatusValues.has(tool.sovereignty.subprocessor_status)) {
      fail(`${tool.__file}: sovereignty.subprocessor_status must be one of ${Array.from(subprocessorStatusValues).join(", ")}`);
    }
    if (tool.sovereignty.export_depth && !exportDepthValues.has(tool.sovereignty.export_depth)) {
      fail(`${tool.__file}: sovereignty.export_depth must be one of ${Array.from(exportDepthValues).join(", ")}`);
    }
    if (tool.sovereignty.backup_recovery_signal && !recoverySignalValues.has(tool.sovereignty.backup_recovery_signal)) {
      fail(`${tool.__file}: sovereignty.backup_recovery_signal must be one of ${Array.from(recoverySignalValues).join(", ")}`);
    }
  }
}

for (const useCase of data["use-cases"]) {
  requireIdList(useCase, "category_ids");
  requireIdList(useCase, "segment_ids");
}

for (const source of data.sources) {
  requireIdList(source, "applies_to");
}

for (const review of data.reviews) {
  requireId(review, "entity_id");
  requireIdList(review, "source_ids");
}

for (const comparison of data.comparisons) {
  requireIdList(comparison, "tool_ids");
  requireId(comparison, "category_id");
}

for (const workflow of data["agent-workflows"]) {
  if (!contentStatuses.has(workflow.status)) {
    fail(`${workflow.__file}: status must be one of ${Array.from(contentStatuses).join(", ")}`);
  }
  if (workflow.status === "online") {
    validateSeoAeoContract(workflow.__file, "agent-workflow", workflow.seo || {}, workflow.aeo || {});
  }
  requireId(workflow, "segment_id");
  requireId(workflow, "use_case_id");
  if (!Array.isArray(workflow.required_surfaces) || workflow.required_surfaces.length === 0) {
    fail(`${workflow.__file}: required_surfaces must be a non-empty list`);
  }
  for (const [role, recommendation] of Object.entries(workflow.recommended_tools || {})) {
    if (!recommendation.tool_id) {
      fail(`${workflow.__file}: recommended_tools.${role}.tool_id is required`);
    } else {
      requireKnownId(workflow.__file, `recommended_tools.${role}.tool_id`, recommendation.tool_id);
    }
    if (!recommendation.reason) {
      fail(`${workflow.__file}: recommended_tools.${role}.reason is required`);
    }
  }
  if (!Array.isArray(workflow.delegation_boundary?.agent_can) || workflow.delegation_boundary.agent_can.length === 0) {
    fail(`${workflow.__file}: delegation_boundary.agent_can must be a non-empty list`);
  }
  if (!Array.isArray(workflow.delegation_boundary?.human_approval_required) || workflow.delegation_boundary.human_approval_required.length === 0) {
    fail(`${workflow.__file}: delegation_boundary.human_approval_required must be a non-empty list`);
  }
  if (!Array.isArray(workflow.failure_modes) || workflow.failure_modes.length === 0) {
    fail(`${workflow.__file}: failure_modes must be a non-empty list`);
  }
}

for (const disclosure of data.disclosures) {
  requireId(disclosure, "entity_id");
}

const slugs = new Map();
for (const [dirName, items] of Object.entries(data)) {
  for (const item of items) {
    if (!item.slug) continue;
    const key = `${dirName}:${item.slug}`;
    if (slugs.has(key)) {
      fail(`${item.__file}: duplicate slug "${item.slug}" also found in ${slugs.get(key)}`);
    }
    slugs.set(key, item.__file);
  }
}

// Anchored rubrics (src/_data/rubrics.yaml) define what each 1–5 level means
// per dimension. They are only meaningful if they cover exactly the dimensions
// every scorecard is required to carry, so assert parity here — a renamed score
// dimension or a forgotten rubric fails the build instead of shipping a score
// the rubric page does not explain.
const rubrics = yaml.load(fs.readFileSync(path.join(root, "rubrics.yaml"), "utf8")) || {};
const rubricDimensions = Object.keys(rubrics.dimensions || {});
for (const dimension of requiredScoreDimensions) {
  if (!rubricDimensions.includes(dimension)) {
    fail(`rubrics.yaml: missing rubric for required score dimension "${dimension}"`);
  }
}
for (const dimension of rubricDimensions) {
  if (!requiredScoreDimensions.includes(dimension)) {
    fail(`rubrics.yaml: rubric "${dimension}" is not a required score dimension`);
    continue;
  }
  const rubric = rubrics.dimensions[dimension];
  if (!["higher_is_better", "lower_is_better"].includes(rubric.direction)) {
    fail(`rubrics.yaml: rubric "${dimension}" must set direction to higher_is_better or lower_is_better`);
  }
  for (const level of ["1", "2", "3", "4", "5"]) {
    if (!rubric.levels?.[level]) {
      fail(`rubrics.yaml: rubric "${dimension}" is missing level "${level}"`);
    }
  }
}

for (const scorecard of data.scorecards) {
  requireId(scorecard, "entity_id");
  requireId(scorecard, "review_id");

  for (const dimension of requiredScoreDimensions) {
    if (!scorecard.scores?.[dimension]) {
      fail(`${scorecard.__file}: missing required score "${dimension}"`);
    }
  }

  for (const [dimension, score] of Object.entries(scorecard.scores || {})) {
    if (!Number.isInteger(score.value) || score.value < 1 || score.value > 5) {
      fail(`${scorecard.__file}: score "${dimension}" must be an integer from 1 to 5`);
    }
    if (!score.reason) {
      fail(`${scorecard.__file}: score "${dimension}" is missing a reason`);
    }
    // confidence is optional, but when present it must be a known evidence-
    // strength level so the badge on the score never renders a stray value.
    if (score.confidence && !["high", "medium", "low"].includes(score.confidence)) {
      fail(`${scorecard.__file}: score "${dimension}" confidence must be high, medium, or low`);
    }
    // evidence is optional and per score (existing scorecards without it stay
    // valid). When present, each entry must point at a real source and state
    // both the claim it backs and when that claim was checked, so a reader can
    // verify which source supports which dimension.
    if (score.evidence !== undefined) {
      if (!Array.isArray(score.evidence)) {
        fail(`${scorecard.__file}: score "${dimension}" evidence must be a list`);
      } else {
        for (const ev of score.evidence) {
          if (!ev || typeof ev !== "object") {
            fail(`${scorecard.__file}: score "${dimension}" evidence entries must be mappings`);
            continue;
          }
          if (!ev.source_id) {
            fail(`${scorecard.__file}: score "${dimension}" evidence entry is missing source_id`);
          } else {
            requireKnownId(scorecard.__file, `score "${dimension}" evidence source_id`, ev.source_id);
          }
          if (!ev.claim) {
            fail(`${scorecard.__file}: score "${dimension}" evidence entry is missing a claim`);
          }
          if (!ev.checked_at) {
            fail(`${scorecard.__file}: score "${dimension}" evidence entry is missing checked_at`);
          }
        }
      }
    }
  }

  // directory_rating is derived from the sub-scores by the roll-up formula in
  // lib/rating.js. Enforce it so every scorecard stays formula-consistent: a
  // stored value may differ from the formula by at most OVERRIDE_LIMIT, and only
  // with a recorded override_reason. Run `node scripts/recompute-ratings.js
  // --apply` after changing sub-scores to refresh it.
  const ratingScore = scorecard.scores?.directory_rating;
  const expectedRating = computeRating(scorecard.scores);
  if (expectedRating !== null && ratingScore && Number.isInteger(ratingScore.value)) {
    const gap = Math.abs(ratingScore.value - expectedRating);
    if (gap > OVERRIDE_LIMIT) {
      fail(`${scorecard.__file}: directory_rating ${ratingScore.value} differs from the formula ${expectedRating} by more than ${OVERRIDE_LIMIT} (run scripts/recompute-ratings.js)`);
    } else if (gap > 0 && !ratingScore.override_reason) {
      fail(`${scorecard.__file}: directory_rating ${ratingScore.value} overrides the formula ${expectedRating}; add an override_reason`);
    } else if (gap === 0 && ratingScore.override_reason) {
      fail(`${scorecard.__file}: directory_rating matches the formula ${expectedRating}; remove the stale override_reason`);
    }
  }
}

if (errors.length > 0) {
  console.error("Data validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Data validation passed.");
