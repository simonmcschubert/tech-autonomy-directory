const test = require("node:test");
const assert = require("node:assert/strict");
const { archivePages, recentSnapshots } = require("../../scripts/v2/archive-sources");

test("resuming an interrupted run recovers recent snapshots and retries older pages", async () => {
  const done = new Map([["existing", "original"]]);
  const urls = ["existing", "recent", "recent", "older", "unavailable"];
  const calls = [];
  await recentSnapshots(urls, done, "2026-12-12", async (url) => {
    calls.push(url);
    if (url === "unavailable") return null;
    const date = url === "recent" ? "20261212" : "20261115";
    return `https://web.archive.org/web/${date}153000/https://example.org/${url}`;
  });
  assert.deepEqual(calls, ["recent", "older", "unavailable"]);
  assert.deepEqual([...done.keys()], ["existing", "recent"]);
  assert.equal(done.get("existing"), "original");
});

test("archive requests start at least 15 seconds apart, with three outstanding at most", async () => {
  const saved = new Map([["old", "existing"]]);
  const started = [];
  const replies = [];
  let time = 0;
  const save = (url) => new Promise((resolve) => {
    started.push([url, time]);
    replies.push(() => resolve("archive/" + url));
  });
  const pause = async (ms) => { time += ms; };
  const work = archivePages(["old", "a", "a", "b", "c", "d"], saved, save, pause, 15000);
  await new Promise(setImmediate);
  assert.deepEqual(started, [["a", 0], ["b", 15000], ["c", 30000]]);
  replies[1]();
  await new Promise(setImmediate);
  assert.deepEqual(started[3], ["d", 45000]);
  replies.forEach((reply) => reply());
  await work;
  assert.equal(saved.size, 5);
  assert.equal(saved.get("old"), "existing");
  assert.equal(saved.get("d"), "archive/d");
});
