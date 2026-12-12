// Global site data. Set SITE_URL at build time for the production/preview origin.
// Production uses https://tech-autonomy.eu. Local builds fall back to the dev server.
const url = (process.env.SITE_URL || "http://localhost:8080").replace(/\/+$/, "");

module.exports = {
  name: "Tech Autonomy",
  tagline: "Software ratings researched and verified by AI",
  description: "Open ratings of business software for small European organisations. Independent AI vendors research the facts and each published quote is checked against its source.",
  url,
  repo: "https://github.com/simonmcschubert/tech-autonomy-directory",
  ogImage: "/assets/og-default.svg",
  language: "en",
  navigation: [
    { label: "Tools", url: "/tools/" },
    { label: "Categories", url: "/categories/" },
    { label: "Method", url: "/method/" },
    { label: "Accuracy", url: "/accuracy/" },
    { label: "Data & MCP", url: "/data/" }
  ]
};
