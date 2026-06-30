module.exports = function(eleventyConfig) {
  const contentStatuses = new Set(["draft", "online", "archive"]);
  const includeDraftContent = process.env.CONTENT_PREVIEW === "true";

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  eleventyConfig.addPreprocessor("contentStatus", "md", function(data, content) {
    if (!this.inputPath.startsWith("./src/content/")) return content;

    if (!contentStatuses.has(data.status)) {
      throw new Error(`${this.inputPath}: status must be one of draft, online, archive`);
    }

    if (data.status !== "online" && !(includeDraftContent && data.status === "draft")) return false;

    return content;
  });

  eleventyConfig.addFilter("readableDate", function(value) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("en", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(date);
  });

  eleventyConfig.addFilter("isoDate", function(value) {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString();
  });

  // True when a review's next_review_due date has passed at build time, so the
  // template can flag a score as stale. Static rebuilds refresh the comparison.
  eleventyConfig.addFilter("isOverdue", function(value) {
    if (!value) return false;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return false;
    return date.getTime() < Date.now();
  });

  eleventyConfig.addFilter("scoreLabel", function(score) {
    if (!score || typeof score.value === "undefined") return "Not scored";
    return `${score.value}/5`;
  });

  eleventyConfig.addFilter("json", function(value) {
    return JSON.stringify(value ?? {})
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026");
  });

  eleventyConfig.addFilter("findById", function(items, id) {
    return (items || []).find((item) => item.id === id);
  });

  eleventyConfig.addFilter("where", function(items, key, value) {
    return (items || []).filter((item) => item[key] === value);
  });

  eleventyConfig.addFilter("whereIdIn", function(items, ids) {
    const wanted = new Set(ids || []);
    return (items || []).filter((item) => wanted.has(item.id));
  });

  eleventyConfig.addFilter("findContentForEntity", function(items, entityId) {
    // Tool and vendor content pages key on `entity_id`; category guide
    // fragments key on `category_id` (per the documented content model). Match
    // either so category guides render their body via category.njk. Entity ids
    // are globally unique (enforced by validate-data.js), so there is no
    // cross-type collision risk.
    return (items || []).find((item) => item.data && (item.data.entity_id === entityId || item.data.category_id === entityId));
  });

  eleventyConfig.addFilter("labelize", function(value) {
    const labels = {
      agent_actionability: "Agent actionability",
      agent_governance: "Agent governance",
      agent_readiness: "Agent readiness",
      agent_recovery: "Agent recovery",
      costs: "Costs",
      complexity: "Complexity",
      directory_rating: "Directory rating",
      ease_of_use: "Ease of use",
      gdpr_conformity: "GDPR conformity",
      lock_in_risk: "Lock-in risk",
      modern_ui: "Modern UI"
    };
    if (labels[value]) return labels[value];

    return String(value || "")
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  });

  eleventyConfig.addFilter("formatValue", function(value) {
    if (Array.isArray(value)) return value.map((item) => String(item).replace(/_/g, " ")).join(", ");
    if (value === true) return "Yes";
    if (value === false) return "No";
    if (typeof value === "undefined" || value === null || value === "") return "Unknown";
    return String(value).replace(/_/g, " ");
  });

  eleventyConfig.addShortcode("year", function() {
    return new Date().getFullYear();
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
