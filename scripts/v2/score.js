#!/usr/bin/env node
// Print area scores and coverage per offering, computed from data/facts/.
//   node scripts/v2/score.js [offering-id ...]
const { loadDataset } = require("../../lib/v2/method");
const { areaScores } = require("../../lib/v2/scoring");

const data = loadDataset();
const wanted = process.argv.slice(2);
for (const offering of data.offerings) {
  if (wanted.length && !wanted.includes(offering.id)) continue;
  const record = data.facts.get(offering.id);
  const scores = areaScores(data.method, data.criteria, offering.deployment, record ? record.facts : {});
  const line = scores.map((s) => `${s.area} ${s.shown ? Math.round(s.score * 100) + "%" : "–"} (${s.known}/${s.applicable})`).join(" · ");
  console.log(`${offering.id.padEnd(36)} ${record ? record.checked_at : "not checked"}  ${line}`);
}
