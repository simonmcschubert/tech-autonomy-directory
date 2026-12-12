// 301 redirects from v1 URLs to v2 pages, written to _site/_redirects
// (Cloudflare Workers static assets). v1 sources live in archive/v1/.
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const V1_TOOLS = path.join(__dirname, "..", "..", "archive", "v1", "src", "_data", "tools");
const V2_TOOLS = path.join(__dirname, "..", "..", "data", "tools");

// v1 category id -> v2 category id (null: dropped in v2).
const CATEGORY_MAP = {
  category_crm: "crm",
  category_knowledge_base: "knowledge-base",
  category_project_management: "project-management",
  category_automation: "automation",
  category_infrastructure_hosting: "cloud-hosting",
  category_ai_agents: "ai-agent-platforms",
  category_ai_productivity: "ai-assistants",
  category_identity_access: "password-managers",
  category_communications: "chat-meetings",
  category_email_calendar_contacts: "email-calendar",
  category_workspace_suites: "workspace-suites",
  category_file_storage: "file-storage",
  category_forms: "forms-surveys",
  category_email_marketing: "email-marketing"
};
const V1_CATEGORY_SLUGS = {
  "ai-agents": "ai-agent-platforms",
  "ai-productivity": "ai-assistants",
  "email-calendar-contacts": "email-calendar",
  forms: "forms-surveys",
  "infrastructure-hosting": "cloud-hosting",
  "communication-meetings": "chat-meetings",
  "identity-access": "password-managers"
};

function ids(dir, key) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".yaml")).map((f) => yaml.load(fs.readFileSync(path.join(dir, f), "utf8"))).map((r) => ({ key: r[key], record: r }));
}

module.exports = function () {
  // Cloudflare treats every rule after the first wildcard as dynamic.
  const wildcards = [
    ["/comparisons/*", "/tools/"],
    ["/alternatives/*", "/tools/"],
    ["/stacks/*", "/tools/"],
    ["/guides/*", "/method/"],
    ["/agent-workflows/*", "/method/"],
    ["/methodology/*", "/method/"]
  ];
  const rules = [];
  for (const slug of ["backup-resilience", "backup", "web-analytics", "monitoring-logs", "uptime-monitoring"]) {
    rules.push([`/categories/${slug}/`, "/categories/"]);
  }
  for (const [from, to] of Object.entries(V1_CATEGORY_SLUGS)) rules.push([`/categories/${from}/`, `/categories/${to}/`]);
  const v2Tools = new Set(ids(V2_TOOLS, "id").map((t) => t.key));
  for (const { record } of ids(V1_TOOLS, "slug")) {
    if (!record.slug || v2Tools.has(record.slug)) continue;
    if (record.slug === "odoo-community" && v2Tools.has("odoo")) {
      rules.push(["/tools/odoo-community/", "/tools/odoo/#odoo--community"]);
      continue;
    }
    const category = CATEGORY_MAP[record.primary_category_id];
    rules.push([`/tools/${record.slug}/`, category ? `/categories/${category}/` : "/tools/"]);
  }
  // Match with and without the trailing slash.
  const all = rules.flatMap(([from, to]) => (from.endsWith("/") ? [[from, to], [from.slice(0, -1), to]] : [[from, to]]));
  return [...all, ...wildcards].map(([from, to]) => `${from} ${to} 301`).join("\n") + "\n";
};
