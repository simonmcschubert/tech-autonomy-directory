#!/usr/bin/env node
// Finalize a fact-checking run after all vendor answers are written:
//   1. check every quote against its page (lib/v2/quotes.js),
//   2. decide each fact by agreement (lib/v2/consensus.js),
//   3. write data/facts/<offering>.yaml and data/runs/<run>/report.md.
//
//   node scripts/v2/finalize-run.js <run-id> [--models '{"claude":"<model id>","openai":"...","mistral":"..."}']
// --models records the model ids the runner dispatched (the audit trail keeps
// both these and the ids each model reported itself).
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { DATA, loadDataset } = require("../../lib/v2/method");
const { checkQuote } = require("../../lib/v2/quotes");
const { decideOffering } = require("../../lib/v2/consensus");
const { areaScores } = require("../../lib/v2/scoring");

const CONCURRENCY = 4;

async function pool(items, worker) {
  const queue = [...items];
  const runners = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length) await worker(queue.shift());
  });
  await Promise.all(runners);
}

function readAnswers(runDir, offeringId, run) {
  const result = {};
  const problems = [];
  for (const vendor of run.vendors) {
    const file = path.join(runDir, "answers", offeringId, `${vendor}.json`);
    if (!fs.existsSync(file)) {
      problems.push(`${vendor}: no answer file`);
      continue;
    }
    try {
      const doc = JSON.parse(fs.readFileSync(file, "utf8"));
      if (doc?.offering !== offeringId || doc.vendor !== vendor || doc.prompt_version !== run.prompt_version ||
          !doc.answers || typeof doc.answers !== "object" || Array.isArray(doc.answers)) {
        problems.push(`${vendor}: wrong offering, vendor, prompt version or answer format`);
        continue;
      }
      result[vendor] = doc;
    } catch (error) {
      problems.push(`${vendor}: invalid JSON (${error.message})`);
    }
  }
  return { result, problems };
}

async function main() {
  const runId = process.argv[2];
  if (!runId) throw new Error("usage: finalize-run.js <run-id> [--models <json>]");
  const modelsArg = process.argv.indexOf("--models");
  const runnerModels = modelsArg > 0 ? JSON.parse(process.argv[modelsArg + 1]) : null;
  console.log(await finalize(runId, runnerModels));
}

async function finalize(runId, runnerModels, dataDir = DATA) {
  const runDir = path.join(dataDir, "runs", runId);
  const run = yaml.load(fs.readFileSync(path.join(runDir, "run.yaml"), "utf8"));
  const data = loadDataset(dataDir);
  if (run.method_version !== data.method.version) {
    throw new Error(`Run uses method ${run.method_version}. Prepare a new run for ${data.method.version}.`);
  }
  const cache = new Map();
  if (runnerModels) run.runner_models = runnerModels;
  const report = [`# Run ${runId}`, "", `Method ${run.method_version}, prompt ${run.prompt_version}, vendors: ${run.vendors.join(", ")}.`, ""];
  const summary = {};

  // Check the whole batch before replacing any previously published facts.
  const batch = run.offerings.map((offeringId) => {
    const offering = data.offerings.find((o) => o.id === offeringId);
    if (!offering) throw new Error(`Unknown offering: ${offeringId}`);
    const { result: raw, problems } = readAnswers(runDir, offeringId, run);
    if (Object.keys(raw).length < 2) {
      throw new Error(`${offeringId}: fewer than two independent answers. ${problems.join(", ")}`);
    }
    return { offeringId, offering, raw, problems };
  });
  for (const { offeringId, offering, raw, problems } of batch) {
    run.models = run.models || {};
    for (const [vendor, doc] of Object.entries(raw)) if (doc.model) run.models[vendor] = doc.model;

    // 1. Quote checks.
    const checks = [];
    for (const [vendor, doc] of Object.entries(raw)) {
      for (const [fieldId, answer] of Object.entries(doc.answers || {})) {
        if (!Array.isArray(answer?.evidence)) continue;
        for (const ev of answer.evidence) {
          // Verification belongs to this run, even if an answer included a check.
          if (!ev || typeof ev !== "object") continue;
          delete ev.check;
          if (typeof ev.url === "string" && /^https?:\/\//i.test(ev.url) && typeof ev.quote === "string" && ev.quote) {
            checks.push({ vendor, fieldId, ev });
          }
        }
      }
    }
    await pool(checks, async (item) => {
      try {
        item.ev.check = await checkQuote(item.ev.url, item.ev.quote, cache);
      } catch (error) {
        item.ev.check = { status: "fetch_failed", reason: String(error.message || error) };
      }
    });
    fs.mkdirSync(path.join(runDir, "checked", offeringId), { recursive: true });
    for (const [vendor, doc] of Object.entries(raw)) {
      fs.writeFileSync(path.join(runDir, "checked", offeringId, `${vendor}.json`), JSON.stringify(doc, null, 2));
    }

    // 2. Consensus.
    const answersByVendor = Object.fromEntries(Object.entries(raw).map(([vendor, doc]) => [vendor, doc.answers || {}]));
    const allFields = [...data.criteria, ...data.infoFields];
    const facts = decideOffering(allFields, offering.deployment, answersByVendor);

    // Keep archive links from earlier runs for unchanged evidence.
    const factsFile = path.join(dataDir, "facts", `${offeringId}.yaml`);
    if (fs.existsSync(factsFile)) {
      const previous = yaml.load(fs.readFileSync(factsFile, "utf8"));
      for (const [id, fact] of Object.entries(facts)) {
        for (const ev of fact.evidence || []) {
          const old = (previous.facts?.[id]?.evidence || []).find((p) => p.url === ev.url && p.page_sha256 === ev.page_sha256);
          if (old?.archive_url) ev.archive_url = old.archive_url;
        }
      }
    }
    const record = {
      offering: offeringId,
      method_version: run.method_version,
      prompt_version: run.prompt_version,
      run: runId,
      checked_at: new Date().toISOString().slice(0, 10),
      vendors: Object.keys(raw),
      models: Object.fromEntries(Object.entries(raw).map(([vendor, doc]) => [vendor, run.runner_models?.[vendor] || doc.model || "unreported"])),
      reported_models: Object.fromEntries(Object.entries(raw).map(([vendor, doc]) => [vendor, doc.model || "unreported"])),
      facts
    };
    fs.mkdirSync(path.dirname(factsFile), { recursive: true });
    fs.writeFileSync(factsFile, yaml.dump(record, { lineWidth: 120, noRefs: true }));

    // 3. Report.
    const statuses = {};
    for (const fact of Object.values(facts)) statuses[fact.status] = (statuses[fact.status] || 0) + 1;
    const quoteStats = {};
    const byVendor = Object.fromEntries(Object.keys(raw).map((vendor) => [vendor, { found: 0, not_found: 0, fetch_failed: 0 }]));
    for (const { vendor, ev } of checks) {
      const status = ev.check.status;
      quoteStats[status] = (quoteStats[status] || 0) + 1;
      byVendor[vendor][status] += 1;
    }
    const scores = areaScores(data.method, data.criteria, offering.deployment, facts);
    summary[offeringId] = { statuses, quotes: quoteStats, quotes_by_vendor: byVendor, problems };
    report.push(`## ${offering.label}`, "");
    if (problems.length) report.push(`Problems: ${problems.join("; ")}`, "");
    report.push(`Facts: ${Object.entries(statuses).map(([k, v]) => `${k} ${v}`).join(", ")}. Quotes: ${Object.entries(quoteStats).map(([k, v]) => `${k} ${v}`).join(", ") || "none"}.`, "");
    report.push("| Vendor | Quotes found | Missing | Fetch failed |", "|---|---:|---:|---:|");
    for (const [vendor, totals] of Object.entries(byVendor)) {
      report.push(`| ${vendor} | ${totals.found} | ${totals.not_found} | ${totals.fetch_failed} |`);
    }
    report.push("", "| Area | Score | Coverage |", "|---|---|---|");
    for (const s of scores) report.push(`| ${s.label} | ${s.score === null ? "–" : Math.round(s.score * 100) + "%"}${s.shown ? "" : " (hidden)"} | ${s.known}/${s.applicable} |`);
    report.push("");
    const open = Object.entries(facts).filter(([, f]) => f.status === "unresolved" || f.status === "no_evidence");
    if (open.length) {
      report.push("| Field | Status | Answers (✓ = quote found) |", "|---|---|---|");
      for (const [id, fact] of open) {
        const answers = Object.entries(fact.answers || {}).map(([v, a]) => `${v}: ${typeof a.value === "object" ? JSON.stringify(a.value) : a.value}${a.supported ? " ✓" : ""}`).join("; ");
        report.push(`| \`${id}\` | ${fact.status} | ${answers} |`);
      }
      report.push("");
    }
  }

  run.status = "finalized";
  run.finalized_at = new Date().toISOString();
  run.summary = summary;
  fs.writeFileSync(path.join(runDir, "run.yaml"), yaml.dump(run, { lineWidth: 120, noRefs: true }));
  fs.writeFileSync(path.join(runDir, "report.md"), report.join("\n"));
  return report.join("\n");
}

module.exports = { finalize };

if (require.main === module) main().catch((error) => {
  console.error(error);
  process.exit(1);
});
