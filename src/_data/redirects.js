// 301 redirects from v1 URLs to v2 pages, written to _site/_redirects
// (Cloudflare Workers static assets). v1 sources live in archive/v1/.
const path = require("path");
const { DATA, ROOT, readYaml, readYamlDir } = require("../../lib/v2/method");

const V1_DATA = path.join(ROOT, "archive/v1/src/_data");

// v1 category id -> v2 category id. Omitted categories have no equivalent.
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
  const categories = new Set(readYaml(path.join(DATA, "categories.yaml")).categories.map((c) => c.id));
  // Keep old aliases that weren't in the final published v1 catalogue.
  const previous = new Map([
    ["backup", null], ["uptime-monitoring", null], ["monitoring-logs", null],
    ["ai-productivity", "ai-assistants"]
  ]);
  for (const { id, slug, published } of readYamlDir(path.join(V1_DATA, "categories"))) {
    if (published !== false) previous.set(slug, CATEGORY_MAP[id]);
  }
  for (const [slug, to] of previous) {
    if (categories.has(slug)) continue;
    rules.push([`/categories/${slug}/`, categories.has(to) ? `/categories/${to}/` : "/categories/"]);
  }
  const v2Tools = new Set(readYamlDir(path.join(DATA, "tools")).map((t) => t.id));
  for (const record of readYamlDir(path.join(V1_DATA, "tools"))) {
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
