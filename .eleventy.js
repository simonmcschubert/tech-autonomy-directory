// Eleventy config for Tech Autonomy v2. The site is a publishing layer over the
// dataset in data/ (see lib/v2/method.js and src/_data/v2.js).
module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  eleventyConfig.addFilter("readableDate", (value) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat("en", { year: "numeric", month: "long", day: "numeric" }).format(date);
  });
  eleventyConfig.addFilter("isoDate", (value) => {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toISOString();
  });
  // JSON for inline <script> and for the API files.
  eleventyConfig.addFilter("json", (value) => JSON.stringify(value ?? null).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026"));
  eleventyConfig.addFilter("jsonPretty", (value) => JSON.stringify(value ?? null, null, 2));
  eleventyConfig.addFilter("pct", (value) => (value === null || value === undefined ? "–" : `${Math.round(value * 100)}%`));
  eleventyConfig.addFilter("infoValue", (value) => {
    if (value === null || value === undefined || value === "unknown") return "Unknown";
    if (value === "not_applicable") return "Not applicable";
    if (value === "none") return "None";
    if (Array.isArray(value)) return value.join(", ");
    if (typeof value === "object" && typeof value.amount === "number") return `${value.currency || "EUR"} ${value.amount}${value.plan ? ` (${value.plan})` : ""}`;
    return String(value);
  });
  const VENDORS = { claude: "Claude", openai: "GPT", mistral: "Mistral" };
  eleventyConfig.addFilter("vendor", (value) => (Array.isArray(value) ? value.map((v) => VENDORS[v] || v).join(", ") : VENDORS[value] || value));
  eleventyConfig.addFilter("where", (items, key, value) => (items || []).filter((item) => item[key] === value));
  eleventyConfig.addFilter("findById", (items, id) => (items || []).find((item) => item.id === id));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk"
  };
};
