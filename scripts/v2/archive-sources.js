#!/usr/bin/env node
// Archive every evidence page of the given offerings with the Internet Archive
// (Wayback Machine), an independent third party, and store the archive link next
// to the evidence in data/facts/. Throttled, because Save Page Now rate-limits.
//
//   node scripts/v2/archive-sources.js [--resume] [offering-id ...]   (default: all offerings)
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const { DATA } = require("../../lib/v2/method");
const { USER_AGENT } = require("../../lib/v2/quotes");

const DELAY_MS = Math.max(15000, Number(process.env.ARCHIVE_DELAY_MS) || 15000);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function archive(url) {
  try {
    const response = await fetch(`https://web.archive.org/save/${url}`, { headers: { "user-agent": USER_AGENT }, redirect: "manual", signal: AbortSignal.timeout(120000) });
    const location = response.headers.get("content-location") || response.headers.get("location");
    if (location && location.includes("/web/")) return new URL(location, "https://web.archive.org").toString();
  } catch {
    // Fall through to the latest existing snapshot.
  }
  return lookup(url);
}

async function lookup(url) {
  try {
    const response = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(30000) });
    const snapshot = (await response.json())?.archived_snapshots?.closest;
    if (snapshot?.available) return snapshot.url.replace(/^http:/, "https:");
  } catch {
    // Leave unarchived; the next run retries.
  }
  return null;
}

// A terminated process may have saved pages but not yet written the offering.
async function recentSnapshots(urls, done, checkedAt, find = lookup) {
  const date = checkedAt.replaceAll("-", "");
  for (const url of new Set(urls)) {
    if (done.has(url)) continue;
    const snapshot = await find(url);
    const captured = snapshot?.match(/^https:\/\/web\.archive\.org\/web\/(\d{8})\d{6}\//)?.[1];
    if (captured && captured >= date) done.set(url, snapshot);
  }
}

// Space out submissions, including across offering boundaries. A slow response
// can overlap the next submission, but at most three saves can be in flight.
async function archivePages(urls, done, save = archive, pause = sleep, delay = DELAY_MS) {
  const pending = new Set();
  for (const url of new Set(urls)) {
    if (done.has(url)) continue;
    if (pending.size >= 3) await Promise.race(pending);
    const request = save(url).then((link) => {
      done.set(url, link);
      pending.delete(request);
    });
    pending.add(request);
    await pause(delay);
  }
  await Promise.all(pending);
}

async function main() {
  const dir = path.join(DATA, "facts");
  const wanted = process.argv.slice(2).filter((arg) => arg !== "--resume");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".yaml") && (!wanted.length || wanted.includes(f.replace(/\.yaml$/, ""))));
  const done = new Map();
  for (const file of files) {
    const full = path.join(dir, file);
    const record = yaml.load(fs.readFileSync(full, "utf8"));
    const missing = Object.values(record.facts || {}).flatMap((fact) => fact.evidence || []).filter((ev) => !ev.archive_url);
    const urls = missing.map((ev) => ev.url);
    if (process.argv.includes("--resume")) await recentSnapshots(urls, done, record.checked_at);
    await archivePages(urls, done);
    let changed = false;
    for (const ev of missing) {
      const link = done.get(ev.url);
      if (link) {
        ev.archive_url = link;
        changed = true;
      }
    }
    if (changed) fs.writeFileSync(full, yaml.dump(record, { lineWidth: 120, noRefs: true }));
    console.log(`${file}: ${changed ? "archive links added" : "nothing new"}`);
  }
  const failed = [...done.entries()].filter(([, link]) => !link).map(([url]) => url);
  if (failed.length) console.log(`Not archived (retry later):\n${failed.join("\n")}`);
}

module.exports = { archivePages, recentSnapshots };

if (require.main === module) main().catch((error) => {
  console.error(error);
  process.exit(1);
});
