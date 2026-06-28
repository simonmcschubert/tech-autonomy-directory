const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");
const directory = require("./directory");

const includeDraftContent = process.env.CONTENT_PREVIEW === "true";
const contentRoot = path.join(__dirname, "..", "content");

const contentTypeLabels = {
  alternative: "Alternative",
  comparison: "Comparison",
  guide: "Guide",
  stack: "Stack",
  tool_profile: "Tool profile",
  vendor_profile: "Vendor profile"
};

function walkMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkMarkdownFiles(fullPath);
    if (!entry.isFile() || !entry.name.endsWith(".md")) return [];
    return [fullPath];
  });
}

function parseMarkdownFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  if (!raw.startsWith("---\n")) return null;

  const end = raw.indexOf("\n---", 4);
  if (end === -1) return null;

  const data = yaml.load(raw.slice(4, end)) || {};
  const body = raw.slice(end + 4);
  return { data, body };
}

function isPublishedContent(data) {
  if (data.status === "online") return true;
  return includeDraftContent && data.status === "draft";
}

function plainText(value) {
  return String(value || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
    .replace(/[#>*_~|:-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function compactText(parts) {
  return parts
    .flatMap((part) => Array.isArray(part) ? part : [part])
    .filter((part) => part !== null && typeof part !== "undefined" && part !== false)
    .map((part) => plainText(part))
    .filter(Boolean)
    .join(" ");
}

function searchItem({ title, url, type, summary, text }) {
  return {
    title,
    url,
    type,
    summary: plainText(summary),
    searchText: compactText([title, type, summary, text]).slice(0, 5000)
  };
}

const onlineContentByEntityId = new Map();
const contentItems = walkMarkdownFiles(contentRoot)
  .sort()
  .map(parseMarkdownFile)
  .filter(Boolean)
  .filter(({ data }) => isPublishedContent(data))
  .filter(({ data }) => data.search_index !== false)
  .map(({ data, body }) => {
    if (data.entity_id) onlineContentByEntityId.set(data.entity_id, data);
    if (data.permalink === false || data.permalink === "false" || !data.permalink) return null;

    return searchItem({
      title: data.title,
      url: data.permalink,
      type: contentTypeLabels[data.content_type] || "Article",
      summary: data.summary || data.seo?.direct_answer || data.aeo?.answer_summary,
      text: compactText([
        data.seo?.primary_query,
        data.seo?.secondary_queries,
        data.seo?.target_question,
        data.aeo?.follow_up_questions,
        body
      ])
    });
  })
  .filter((item) => item && item.title && item.url);

const categoriesById = new Map((directory.categories || []).map((category) => [category.id, category]));
const vendorsById = new Map((directory.vendors || []).map((vendor) => [vendor.id, vendor]));

const toolItems = (directory.tools || []).map((tool) => {
  const vendor = vendorsById.get(tool.vendor_id);
  const category = categoriesById.get(tool.primary_category_id);
  const content = onlineContentByEntityId.get(tool.id);

  return searchItem({
    title: tool.name,
    url: `/tools/${tool.slug}/`,
    type: "Tool",
    summary: content?.summary || tool.summary || category?.summary,
    text: compactText([
      vendor?.name,
      vendor?.jurisdiction,
      category?.name,
      tool.license,
      tool.hosting_model,
      tool.hosting_regions,
      tool.sovereignty?.data_residency_notes,
      tool.sovereignty?.sovereignty_notes,
      tool.sovereignty?.portability_notes,
      content?.best_for,
      content?.avoid_if,
      content?.seo?.direct_answer,
      content?.aeo?.follow_up_questions
    ])
  });
});

const categoryItems = (directory.categories || []).map((category) => (
  searchItem({
    title: category.name,
    url: `/categories/${category.slug}/`,
    type: "Category",
    summary: category.buyer_question || category.summary,
    text: compactText([category.summary])
  })
));

const workflowItems = (directory.agentWorkflows || []).map((workflow) => (
  searchItem({
    title: workflow.name,
    url: `/agent-workflows/${workflow.slug}/`,
    type: "Agent workflow",
    summary: workflow.summary,
    text: compactText([
      workflow.seo?.primary_query,
      workflow.seo?.target_question,
      workflow.seo?.direct_answer,
      workflow.aeo?.follow_up_questions,
      workflow.required_surfaces,
      workflow.delegation_boundary?.agent_can,
      workflow.delegation_boundary?.human_approval_required
    ])
  })
));

module.exports = [
  ...toolItems,
  ...categoryItems,
  ...workflowItems,
  ...contentItems
];
