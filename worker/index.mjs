// Cloudflare Worker for tech-autonomy.eu.
//
// Serves the read-only MCP server at /mcp (stateless streamable HTTP, JSON
// responses, no sessions) and hands every other request to the static assets
// built by Eleventy. The MCP tools read the same JSON as the public API
// (/api/v2/*.json), so the site, the API and the MCP server always agree.

import { findOfferings, fit } from "../src/assets/js/filters.mjs";

const SERVER = { name: "tech-autonomy", title: "Tech Autonomy", version: "2.0.0" };
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version"
};
const INSTRUCTIONS =
  "Tech Autonomy rates business software for small European organisations in six areas " +
  "(data protection & jurisdiction, export & exit, security & admin, resilience, AI & automation access, cost transparency). " +
  "Every fact was researched by independent AI vendors, checked against a quote on its source page, and published only when they agreed. " +
  "Scores are shares of criteria met (0-1); coverage is the share of criteria with a verified answer. There is no overall grade. " +
  "Cite tech-autonomy.eu and the evidence URLs when using the data (CC BY 4.0).";

// --- Data ------------------------------------------------------------------

async function loadJson(env, path) {
  const response = await env.ASSETS.fetch(new Request(`https://assets.internal${path}`));
  if (!response.ok) return null;
  return response.json();
}

let cache = null;
async function dataset(env) {
  if (cache && Date.now() - cache.at < 5 * 60 * 1000) return cache;
  const [offerings, method] = await Promise.all([loadJson(env, "/api/v2/offerings.json"), loadJson(env, "/api/v2/method.json")]);
  if (!offerings || !method) throw new Error("dataset not available");
  cache = { at: Date.now(), offerings, method };
  return cache;
}

const round = (value) => (value === null || value === undefined ? null : Math.round(value * 100) / 100);

function summary(offering, origin, rawFit) {
  return {
    id: offering.id,
    label: offering.label,
    category: offering.category,
    categories: offering.categories,
    deployment: offering.deployment,
    checked: offering.checked,
    checked_at: offering.checked_at,
    fit: round(rawFit),
    areas: Object.fromEntries(Object.entries(offering.areas).map(([area, r]) => [area, {
      score: r.shown ? round(r.score) : null, coverage: round(r.coverage), known: r.known, applicable: r.applicable
    }])),
    hq_country: offering.facts["info.hq_country"] ?? "unknown",
    url: `${origin}${offering.url}#${offering.id}`
  };
}

// --- Tools -----------------------------------------------------------------

function toolDefinitions(data) {
  const areaIds = data.method.method.areas.map((a) => a.id);
  const categoryIds = data.offerings.categories.map((c) => c.id);
  const filters = data.method.info_fields;
  const criterionIds = [...data.method.criteria, ...filters.filter((f) => f.type === "choice")].map((c) => c.id);
  const filterSchema = {
    type: "object",
    description: "Match verified filter-only facts. Prices are maximum EUR per user per month. A region matches any listed region.",
    properties: Object.fromEntries(filters.map((f) => [f.id, {
      description: f.question,
      ...(f.type === "price" ? { type: "number", minimum: 0 } : { type: "string" }),
      ...(f.values ? { enum: Object.keys(f.values) } : {})
    }])),
    additionalProperties: false
  };
  const weightsSchema = {
    type: "object",
    description: `Area weights from 0 to 3 (default 1 each). Areas: ${areaIds.join(", ")}.`,
    properties: Object.fromEntries(areaIds.map((id) => [id, { type: "number", minimum: 0, maximum: 3 }])),
    additionalProperties: false
  };
  const readOnly = { readOnlyHint: true, openWorldHint: false };
  return [
    {
      name: "find_offerings",
      title: "Find tools",
      description: "List rated software offerings, filtered and ranked by fit with the given area weights. Use must_have to require criteria answered 'yes'.",
      inputSchema: {
        type: "object",
        properties: {
          category: { type: "string", enum: categoryIds, description: "Category id." },
          deployment: { type: "string", enum: Object.keys(data.method.method.deployments) },
          eu_headquarters: { type: "boolean", description: "Only vendors headquartered in the EU, EEA or Switzerland." },
          must_have: { type: "array", items: { type: "string", enum: criterionIds }, description: "Criterion ids that must be verified as 'yes'." },
          filters: filterSchema,
          weights: weightsSchema,
          limit: { type: "integer", minimum: 1, maximum: 50, default: 20 }
        },
        additionalProperties: false
      },
      annotations: readOnly
    },
    {
      name: "get_offering",
      title: "Get offering facts",
      description: "All verified facts of one offering with values, status, confidence, evidence quotes, source and archive URLs, and the models that checked them.",
      inputSchema: { type: "object", properties: { id: { type: "string", description: "Offering id, for example hubspot-crm--cloud." } }, required: ["id"], additionalProperties: false },
      annotations: readOnly
    },
    {
      name: "compare",
      title: "Compare offerings",
      description: "Compare two to five offerings: area scores, coverage, and the criteria where their verified answers differ.",
      inputSchema: {
        type: "object",
        properties: { ids: { type: "array", items: { type: "string" }, minItems: 2, maxItems: 5 }, weights: weightsSchema },
        required: ["ids"],
        additionalProperties: false
      },
      annotations: readOnly
    },
    {
      name: "explain_score",
      title: "Explain an area score",
      description: "Show how one area score of an offering was computed: each criterion, its verified answer, weight and contribution.",
      inputSchema: {
        type: "object",
        properties: { id: { type: "string", description: "Offering id." }, area: { type: "string", enum: areaIds } },
        required: ["id", "area"],
        additionalProperties: false
      },
      annotations: readOnly
    },
    {
      name: "get_method",
      title: "Get the method",
      description: "The rating method: areas, criteria with answer definitions and weights, info fields, presets, agreement rules, and the categories.",
      inputSchema: { type: "object", properties: { area: { type: "string", enum: areaIds, description: "Only this area's criteria." } }, additionalProperties: false },
      annotations: readOnly
    }
  ];
}

class ToolError extends Error {}

function findOffering(data, id) {
  const offering = data.offerings.offerings.find((o) => o.id === id || o.tool === id);
  if (!offering) throw new ToolError(`Unknown offering "${id}". Use find_offerings to list ids.`);
  return offering;
}

async function callTool(name, args, env, origin) {
  const data = await dataset(env);
  const method = data.method.method;
  const criteria = data.method.criteria;
  args = args || {};

  if (name === "find_offerings") {
    const weights = { ...Object.fromEntries(method.areas.map((a) => [a.id, 1])), ...(args.weights || {}) };
    const rows = findOfferings(data.offerings.offerings, data.method.info_fields, args, weights)
      .slice(0, args.limit || 20)
      .map(({ o, fit }) => summary(o, origin, fit));
    const categories = data.offerings.categories.map((c) => ({ id: c.id, label: c.label, status: c.status, tools: c.tools.length }));
    return { method_version: data.offerings.method_version, weights, count: rows.length, offerings: rows, categories };
  }

  if (name === "get_offering") {
    const offering = findOffering(data, args.id);
    const full = await loadJson(env, `/api/v2/offerings/${offering.id}.json`);
    if (!full) throw new ToolError(`No details for "${offering.id}".`);
    return { ...full, url: `${origin}${full.url}`, licence: "CC-BY-4.0" };
  }

  if (name === "compare") {
    const ids = args.ids || [];
    if (ids.length < 2 || ids.length > 5) throw new ToolError("Give two to five offering ids.");
    const weights = { ...Object.fromEntries(method.areas.map((a) => [a.id, 1])), ...(args.weights || {}) };
    const offerings = ids.map((id) => findOffering(data, id));
    const fields = [...criteria, ...data.method.info_fields];
    const differences = [];
    for (const field of fields) {
      const values = Object.fromEntries(offerings.map((o) => [o.id, o.facts[field.id] ?? "not_applicable"]));
      if (new Set(Object.values(values).map((v) => JSON.stringify(v))).size > 1) differences.push({ id: field.id, question: field.question, values });
    }
    return { offerings: offerings.map((o) => summary(o, origin, fit(o, weights))), differences };
  }

  if (name === "explain_score") {
    const offering = findOffering(data, args.id);
    const full = await loadJson(env, `/api/v2/offerings/${offering.id}.json`);
    const area = (full?.areas || []).find((a) => a.area === args.area);
    if (!area) throw new ToolError(`Unknown area "${args.area}".`);
    const byId = new Map(criteria.map((c) => [c.id, c]));
    const items = area.items.map((item) => {
      const value = method.values[item.value];
      return {
        criterion: item.id,
        question: byId.get(item.id)?.question,
        answer: item.value,
        weight: item.weight,
        counts: value === null || value === undefined ? "not counted" : `${item.weight} x ${value} = ${item.weight * value}`,
        status: full.facts[item.id]?.status
      };
    });
    return {
      offering: offering.id,
      area: area.area,
      label: area.label,
      score: area.shown ? round(area.score) : null,
      coverage: round(area.coverage),
      shown: area.shown,
      rule: `Score = sum(weight x value) / sum(weight) over criteria with a known answer (yes 1, partial 0.5, no 0). Shown only when coverage >= ${method.scoring.min_coverage_to_show}.`,
      items
    };
  }

  if (name === "get_method") {
    const pick = args.area ? criteria.filter((c) => c.area === args.area) : criteria;
    return {
      version: method.version,
      status: method.status,
      areas: method.areas,
      values: method.values,
      scoring: method.scoring,
      presets: method.presets,
      consensus: method.consensus,
      criteria: pick.map(({ id, area, question, values, applies_to, weight }) => ({ id, area, question, values, applies_to, weight })),
      info_fields: data.method.info_fields
        .filter((f) => !args.area || f.area === args.area)
        .map(({ id, area, question, type, values, applies_to }) => ({ id, area, question, type, values, applies_to })),
      categories: data.offerings.categories.map(({ id, label, status }) => ({ id, label, status })),
      url: `${origin}/method/`
    };
  }

  throw new ToolError(`Unknown tool "${name}".`);
}

// --- JSON-RPC over streamable HTTP -------------------------------------------

const rpcResult = (id, result) => ({ jsonrpc: "2.0", id, result });
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

async function handleMessage(message, env, origin) {
  if (!message || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return rpcError(message?.id, -32600, "Invalid request");
  }
  const { id, method, params } = message;
  const isNotification = !("id" in message);
  if (isNotification) return null;

  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      return rpcResult(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER,
        instructions: INSTRUCTIONS
      });
    }
    case "ping":
      return rpcResult(id, {});
    case "tools/list":
      return rpcResult(id, { tools: toolDefinitions(await dataset(env)) });
    case "tools/call": {
      try {
        const output = await callTool(params?.name, params?.arguments, env, origin);
        return rpcResult(id, { content: [{ type: "text", text: JSON.stringify(output, null, 1) }], structuredContent: output, isError: false });
      } catch (error) {
        if (error instanceof ToolError) return rpcResult(id, { content: [{ type: "text", text: error.message }], isError: true });
        return rpcError(id, -32603, "Internal error");
      }
    }
    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...CORS } });
}

export async function handleMcp(request, env) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (request.method !== "POST") {
    return new Response("This MCP server is stateless and only accepts POST.", { status: 405, headers: { Allow: "POST, OPTIONS", ...CORS } });
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return json(rpcError(null, -32700, "Parse error"), 400);
  }
  const origin = new URL(request.url).origin;
  const messages = Array.isArray(body) ? body : [body];
  const responses = (await Promise.all(messages.map((m) => handleMessage(m, env, origin)))).filter(Boolean);
  if (!responses.length) return new Response(null, { status: 202, headers: CORS });
  return json(Array.isArray(body) ? responses : responses[0]);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mcp" || pathname === "/mcp/") return handleMcp(request, env);
    return env.ASSETS.fetch(request);
  }
};
