(function() {
  const root = document.querySelector("[data-tool-directory]");
  const dataNode = document.getElementById("tool-filter-data");
  if (!root || !dataNode) return;

  const filters = JSON.parse(dataNode.textContent || "{}");
  const form = root.querySelector("[data-filter-form]");
  const searchInput = root.querySelector("[data-tool-search]");
  const resetButton = root.querySelector("[data-filter-reset]");
  const countNode = root.querySelector("[data-result-count]");
  const emptyNode = root.querySelector("[data-empty-results]");
  const cards = Array.from(root.querySelectorAll("[data-tool-card]"));
  const filterMap = new Map();

  for (const group of filters.filter_groups || []) {
    for (const filter of group.filters || []) {
      filterMap.set(filter.id, filter);
    }
  }

  function selectedFilters() {
    const selected = new Map();
    const checked = form ? Array.from(form.querySelectorAll("input[type='checkbox']:checked")) : [];

    for (const input of checked) {
      if (!selected.has(input.name)) selected.set(input.name, []);
      selected.get(input.name).push(input.value);
    }

    return selected;
  }

  function optionFor(filter, value) {
    return (filter.options || []).find((option) => String(option.value) === String(value));
  }

  function numberValue(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : null;
  }

  function listValue(value) {
    return String(value || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function matchEmployeeRange(card, option) {
    const match = option.match || {};
    const min = numberValue(card.dataset.minEmployees);
    const max = numberValue(card.dataset.maxEmployees);
    if (min === null || max === null) return false;
    if (typeof match.min_employees_lte !== "undefined" && min > Number(match.min_employees_lte)) return false;
    if (typeof match.max_employees_gte !== "undefined" && max < Number(match.max_employees_gte)) return false;
    return true;
  }

  function matchLaunchYear(card, option) {
    const match = option.match || {};
    const launchYear = card.dataset.launchYear;
    if (match.launch_year) return launchYear === String(match.launch_year);

    const year = numberValue(launchYear);
    if (year === null) return false;
    if (typeof match.launch_year_gte !== "undefined" && year < Number(match.launch_year_gte)) return false;
    if (typeof match.launch_year_lte !== "undefined" && year > Number(match.launch_year_lte)) return false;
    return true;
  }

  function matchSimple(card, key, value) {
    return String(card.dataset[key] || "") === String(value);
  }

  function matchList(card, key, value) {
    return listValue(card.dataset[key]).includes(String(value));
  }

  function vendorRegion(countryCode) {
    const country = String(countryCode || "unknown").toUpperCase();
    const euEeaCountries = new Set([
      "AT", "BE", "BG", "HR", "CY", "CZ", "DE", "DK", "EE", "ES", "FI", "FR",
      "GR", "HU", "IE", "IS", "IT", "LI", "LT", "LU", "LV", "MT", "NL", "NO",
      "PL", "PT", "RO", "SE", "SI", "SK"
    ]);

    if (!country || country === "UNKNOWN") return "unknown";
    if (euEeaCountries.has(country)) return "eu_eea";
    if (country === "GB" || country === "UK") return "uk";
    if (country === "US") return "us";
    return "other";
  }

  function matchScore(card, filter, value) {
    const option = optionFor(filter, value);
    if (option && option.match && option.match.free_plan === true) {
      return card.dataset.freePlan === "true";
    }

    // Score filter ids are snake_case score dimensions (e.g. agent_readiness)
    // and map to the camelCase data-* attribute the card template emits
    // (data-agent-readiness -> dataset.agentReadiness). validate-data.js
    // enforces that every score filter id is a real dimension, so a rename
    // fails the build rather than silently matching nothing here.
    const score = numberValue(card.dataset[filter.id.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase())]);
    const threshold = numberValue(value);
    if (score === null || threshold === null) return false;

    if (filter.type === "maximum_score") return score <= threshold;
    return score >= threshold;
  }

  function matchesFilter(card, filterId, values) {
    const filter = filterMap.get(filterId);
    if (!filter) return true;

    return values.some((value) => {
      const option = optionFor(filter, value) || {};

      if (filterId === "category") return matchSimple(card, "category", value);
      if (filterId === "team_size") return matchEmployeeRange(card, option);
      if (filterId === "launch_year") return matchLaunchYear(card, option);
      if (filterId === "non_profit_discount") return matchSimple(card, "nonProfitDiscount", value);
      if (filterId === "free_plan") return matchSimple(card, "freePlan", value);
      if (filterId === "adoption_signal") return matchSimple(card, "adoptionSignal", value);
      if (filterId === "vendor_region") return vendorRegion(card.dataset.vendorCountry) === String(value);
      if (filterId === "eu_presence") return matchSimple(card, "euPresence", value);
      if (filterId === "hosting_model") return matchList(card, "hostingModel", value);
      if (filterId === "hosting_region") return matchList(card, "hostingRegion", value);
      if (filterId === "license") return matchSimple(card, "license", value);
      if (filterId === "open_source") return matchSimple(card, "openSource", value);
      if (filterId === "self_hosting") return value === "self_hostable"
        ? card.dataset.selfHostable === "true"
        : card.dataset.selfHostable === "false";
      if (filterId === "dpa_status") return matchSimple(card, "dpaStatus", value);
      if (filterId === "subprocessor_status") return matchSimple(card, "subprocessorStatus", value);
      if (filterId === "export_depth") return matchSimple(card, "exportDepth", value);
      if (filterId === "backup_recovery_signal") return matchSimple(card, "backupRecoverySignal", value);
      if (filterId === "api_access") return matchSimple(card, "apiAccess", value);
      if (filterId === "webhook_support") return matchSimple(card, "webhookSupport", value);
      if (filterId === "automation_surfaces") return matchList(card, "automationSurfaces", value);
      if (filterId === "audit_logs") return matchSimple(card, "auditLogs", value);

      return matchScore(card, filter, value);
    });
  }

  function matchesSearch(card, query) {
    if (!query) return true;
    const haystack = [
      card.dataset.name,
      card.dataset.vendor,
      card.dataset.summary
    ].join(" ").toLowerCase();

    return haystack.includes(query);
  }

  function updateDirectory() {
    const selected = selectedFilters();
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let visibleCount = 0;

    for (const card of cards) {
      const filtersMatch = Array.from(selected.entries())
        .every(([filterId, values]) => matchesFilter(card, filterId, values));
      const isVisible = filtersMatch && matchesSearch(card, query);

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    }

    if (countNode) countNode.textContent = `${visibleCount} ${visibleCount === 1 ? "tool" : "tools"}`;
    if (emptyNode) emptyNode.hidden = visibleCount !== 0;
  }

  if (form) form.addEventListener("change", updateDirectory);
  if (searchInput) searchInput.addEventListener("input", updateDirectory);
  if (resetButton) {
    resetButton.addEventListener("click", function() {
      if (form) form.reset();
      if (searchInput) searchInput.value = "";
      updateDirectory();
      if (searchInput) searchInput.focus();
    });
  }

  updateDirectory();
})();
