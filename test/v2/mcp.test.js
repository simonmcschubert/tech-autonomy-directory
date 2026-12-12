// MCP worker against the built site (_site). Run after `pnpm build`.
const test = require("node:test");
const assert = require("node:assert");
const fs = require("fs");
const path = require("path");

const SITE = path.join(__dirname, "..", "..", "_site");
const env = {
  ASSETS: {
    async fetch(request) {
      const file = path.join(SITE, new URL(request.url).pathname);
      if (!fs.existsSync(file)) return new Response("not found", { status: 404 });
      return new Response(fs.readFileSync(file), { status: 200 });
    }
  }
};

async function rpc(worker, body, bindings = env) {
  const response = await worker.fetch(new Request("https://tech-autonomy.eu/mcp", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" }, body: JSON.stringify(body) }), bindings);
  return { status: response.status, body: response.status === 202 ? null : await response.json() };
}

test("MCP ranks before rounding and breaks exact ties by label", async () => {
  const { default: worker } = await import("../../worker/index.mjs?ranking");
  const offering = (id, score) => ({
    id, label: id, facts: {}, areas: { exit: { score, coverage: 1, shown: true } }
  });
  const bindings = { ASSETS: { fetch: async (request) => Response.json(
    request.url.endsWith("method.json") ? { method: { areas: [{ id: "exit" }] } } : {
      categories: [], offerings: [offering("a", 0.901), offering("c", 0.904), offering("b", 0.904)]
    }
  ) } };
  const result = await rpc(worker, { jsonrpc: "2.0", id: 1, method: "tools/call",
    params: { name: "find_offerings", arguments: { limit: 2 } } }, bindings);
  assert.deepEqual(result.body.result.structuredContent.offerings.map((o) => o.id), ["b", "c"]);
});

test("MCP returns a JSON-RPC error for invalid message types", async () => {
  const { default: worker } = await import("../../worker/index.mjs");
  const result = await rpc(worker, "invalid");
  assert.equal(result.body.error.code, -32600);
});

test("MCP server answers initialize, tools/list and tools/call", { skip: !fs.existsSync(path.join(SITE, "api/v2/offerings.json")) && "build the site first" }, async () => {
  const { default: worker } = await import("../../worker/index.mjs");
  const init = await rpc(worker, { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "test", version: "1" } } });
  assert.equal(init.body.result.protocolVersion, "2025-06-18");
  assert.equal((await rpc(worker, { jsonrpc: "2.0", method: "notifications/initialized" })).status, 202);

  const list = await rpc(worker, { jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.deepEqual(list.body.result.tools.map((t) => t.name), ["find_offerings", "get_offering", "compare", "explain_score", "get_method"]);

  const find = await rpc(worker, { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "find_offerings", arguments: { category: "crm" } } });
  assert.equal(find.body.result.isError, false);
  const first = find.body.result.structuredContent.offerings[0];
  assert.ok(first.id);

  const filters = list.body.result.tools[0].inputSchema.properties.filters.properties;
  assert.equal(Object.keys(filters).length, 19);
  assert.ok(!filters["ai.sandbox"]);
  const call = async (name, args) => (await rpc(worker, {
    jsonrpc: "2.0", id: 8, method: "tools/call", params: { name, arguments: args }
  })).body.result.structuredContent;
  const ai = await call("get_method", { area: "ai_access" });
  assert.deepEqual(ai.criteria.map((c) => c.id), ["ai.public_api"]);
  assert.ok(ai.info_fields.find((f) => f.id === "ai.official_mcp_server").values.partial);
  const detail = await call("get_offering", { id: first.id });
  assert.ok(!detail.facts["ai.sandbox"]);
  assert.equal(detail.method_version, ai.version);
  const known = ai.info_fields.find((f) => detail.facts[f.id]?.status === "agreed");
  assert.ok(known);
  const query = async (value) => (await call("find_offerings", {
    category: "crm", filters: { [known.id]: value }
  })).offerings.find((o) => o.id === first.id);
  const answer = detail.facts[known.id].value;
  assert.equal((await query(answer)).fit, first.fit);
  assert.ok(!(await query(answer === "yes" ? "no" : "yes")));
  const api = await call("explain_score", { id: first.id, area: "ai_access" });
  assert.deepEqual(api.items.map((item) => item.criterion), ["ai.public_api"]);

  const explain = await rpc(worker, { jsonrpc: "2.0", id: 4, method: "tools/call", params: { name: "explain_score", arguments: { id: first.id, area: "exit" } } });
  assert.equal(explain.body.result.structuredContent.area, "exit");

  const bad = await rpc(worker, { jsonrpc: "2.0", id: 5, method: "tools/call", params: { name: "get_offering", arguments: { id: "nope" } } });
  assert.equal(bad.body.result.isError, true);

  const unknown = await rpc(worker, { jsonrpc: "2.0", id: 6, method: "nope" });
  assert.equal(unknown.body.error.code, -32601);

  const assets = await worker.fetch(new Request("https://tech-autonomy.eu/robots.txt"), env);
  assert.equal(assets.status, 200);
});
