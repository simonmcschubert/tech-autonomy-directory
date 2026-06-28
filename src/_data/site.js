// Global site data. Set SITE_URL at build time for the production/preview origin.
// No real production domain is committed here on purpose; absolute URLs
// (canonical, Open Graph, sitemap) are only correct when SITE_URL is provided.
// Local builds fall back to the dev server origin so output stays valid.
const url = (process.env.SITE_URL || "http://localhost:8080").replace(/\/+$/, "");

module.exports = {
  name: "European SMB Software Sovereignty Toolbox",
  description: "A practical sovereignty-aware software stack decision guide for European SMBs.",
  url,
  ogImage: "/assets/og-default.svg",
  language: "en",
  navigation: [
    { label: "Tools", url: "/tools/" },
    { label: "Categories", url: "/categories/" },
    { label: "Comparisons", url: "/comparisons/" },
    { label: "Alternatives", url: "/alternatives/" },
    { label: "Governed Agents", url: "/agent-workflows/" },
    { label: "Stacks", url: "/stacks/" },
    { label: "Methodology", url: "/methodology/" }
  ]
};
