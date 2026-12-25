#!/usr/bin/env node
// Prepare a fact-checking run: one research brief per offering, and the list of
// (offering, vendor) jobs the runner must dispatch.
//
//   node scripts/v2/prepare-run.js [--vendors claude,openai,mistral] [--category crm] [offering-id ...]
//
// --category selects tools by their main category, so a tool that is also listed
// elsewhere (`also_in`) is researched once.
//
// Prints the job list as JSON. The verify-offerings skill dispatches each job
// to its vendor through T3 Code; see .agents/skills/verify-offerings/SKILL.md.
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { ROOT, DATA, loadDataset, applicableFields } = require("../../lib/v2/method");

const PROMPT_VERSION = "research-2";
const DEFAULT_VENDORS = ["claude", "openai"];

function parseArgs(argv) {
  const args = { vendors: DEFAULT_VENDORS, category: null, offerings: [] };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--vendors") args.vendors = argv[++i].split(",").map((v) => v.trim()).filter(Boolean);
    else if (argv[i] === "--category") args.category = argv[++i];
    else args.offerings.push(argv[i]);
  }
  return args;
}

function fieldBlock(field) {
  const lines = [`### \`${field.id}\``, "", field.question, ""];
  if (field.values) {
    for (const [value, meaning] of Object.entries(field.values)) lines.push(`- \`${value}\`: ${meaning}`);
    lines.push("- `unknown`: no reliable evidence found.");
  } else {
    // Answer formats are part of the prompt (versioned with PROMPT_VERSION).
    // Field-specific formats win over the type default.
    const formats = {
      country: 'ISO 3166-1 alpha-2 code, for example "DE".',
      text: "A short string.",
      list: 'A JSON array of short strings, for example ["EU", "US"].',
      price: 'An object {"amount": 12.5, "currency": "EUR", "plan": "Plan name"}, or "none" if no such plan exists. Price per user (seat) per month, billed annually, excluding VAT. Convert only if the page shows EUR; otherwise give the shown currency.',
      "info.ultimate_parent": 'The top parent company\'s name without legal form, then its ISO 3166-1 alpha-2 country code in parentheses, for example "Alphabet (US)". Answer exactly "none" when no other company controls the vendor (for example when it is independent or itself publicly listed); give the reason in `note`, not in `value`.',
      "info.data_regions": 'A JSON array of region codes, nothing else: "EU" for any location in the EU or EEA, "UK", "CH", "US", "CA", "AU", "JP", "IN", "SG", "BR", or an ISO 3166-1 alpha-2 code for other countries. Put cities, countries inside the EU or other details in `note`, not in `value`.',
      "info.licence": 'An SPDX licence identifier, for example "AGPL-3.0-only" or "BUSL-1.1", or exactly "proprietary".'
    };
    lines.push(`Format: ${formats[field.id] || formats[field.type] || "A short string."} Use \`unknown\` if not found.`);
  }
  if (field.look_at) lines.push("", `Where to look: ${field.look_at}`);
  return lines.join("\n");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const data = loadDataset();
  let offerings = data.offerings;
  if (args.category) offerings = offerings.filter((o) => o.category === args.category);
  if (args.offerings.length) offerings = offerings.filter((o) => args.offerings.includes(o.id));
  if (!offerings.length) {
    console.error("No matching offerings. Add tools under data/tools/ first.");
    process.exit(1);
  }
  const template = fs.readFileSync(path.join(ROOT, "prompts", `${PROMPT_VERSION}.md`), "utf8").replace(/<!--[\s\S]*?-->\s*/, "");
  const date = new Date().toISOString().slice(0, 10);
  const label = args.category || (offerings.length === 1 ? offerings[0].id : "batch");
  const runId = `${date}-${label}-${Math.random().toString(36).slice(2, 6)}`;
  const runDir = path.join(DATA, "runs", runId);
  fs.mkdirSync(path.join(runDir, "briefs"), { recursive: true });

  const jobs = [];
  for (const offering of offerings) {
    const tool = data.tools.find((t) => t.id === offering.tool_id);
    const deployment = data.method.deployments[offering.deployment];
    const { criteria, infoFields } = applicableFields(data, offering.deployment);
    const fields = [...criteria, ...infoFields].map(fieldBlock).join("\n\n");
    for (const vendor of args.vendors) {
      const outputPath = path.join(runDir, "answers", offering.id, `${vendor}.json`);
      const brief = template
        .replaceAll("{{OFFERING_LABEL}}", offering.label)
        .replaceAll("{{OFFERING_ID}}", offering.id)
        .replaceAll("{{TOOL_NAME}}", tool.name)
        .replaceAll("{{VENDOR}}", tool.vendor)
        .replaceAll("{{HOMEPAGE}}", offering.url || tool.homepage)
        .replaceAll("{{DEPLOYMENT_LABEL}}", deployment.label)
        .replaceAll("{{DEPLOYMENT_DESCRIPTION}}", deployment.description)
        .replaceAll("{{DATE}}", date)
        .replaceAll("{{FIELDS}}", fields)
        .replaceAll("{{OUTPUT_PATH}}", outputPath)
        .replaceAll("{{VENDOR_KEY}}", vendor);
      const briefPath = path.join(runDir, "briefs", `${offering.id}--${vendor}.md`);
      fs.writeFileSync(briefPath, brief);
      jobs.push({ offering: offering.id, vendor, brief_path: briefPath, output_path: outputPath });
    }
  }
  const run = {
    id: runId,
    created_at: new Date().toISOString(),
    method_version: data.method.version,
    prompt_version: PROMPT_VERSION,
    vendors: args.vendors,
    models: {},
    status: "prepared",
    offerings: offerings.map((o) => o.id)
  };
  fs.writeFileSync(path.join(runDir, "run.yaml"), yaml.dump(run, { lineWidth: 120 }));
  console.log(JSON.stringify({ run_id: runId, run_dir: runDir, jobs }, null, 2));
}

main();
