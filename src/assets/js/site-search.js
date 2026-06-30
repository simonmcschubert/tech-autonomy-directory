(function() {
  const root = document.querySelector("[data-site-search]");
  if (!root) return;

  const openButtons = Array.from(document.querySelectorAll("[data-search-open]"));
  const overlay = root.querySelector("[data-search-overlay]");
  const input = root.querySelector("[data-search-input]");
  const resultsNode = root.querySelector("[data-search-results]");
  const emptyNode = root.querySelector("[data-search-empty]");
  const closeButton = root.querySelector("[data-search-close]");
  const dialog = root.querySelector("[role='dialog']");
  let index = [];
  let isLoaded = false;
  let activeIndex = 0;
  let lastFocused = null;

  function normalize(value) {
    return String(value || "").toLowerCase();
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function scoreItem(item, query, tokens) {
    if (!query) return item.type === "Tool" ? 8 : 5;

    const title = normalize(item.title);
    const summary = normalize(item.summary);
    const searchText = normalize(item.searchText);
    let score = 0;

    if (title === query) score += 120;
    if (title.startsWith(query)) score += 80;
    if (title.includes(query)) score += 55;
    if (summary.includes(query)) score += 30;
    if (searchText.includes(query)) score += 15;

    for (const token of tokens) {
      if (title.includes(token)) score += 18;
      if (summary.includes(token)) score += 8;
      if (searchText.includes(token)) score += 4;
    }

    return score;
  }

  function rankedResults(query) {
    const normalizedQuery = normalize(query).trim();
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return index
      .map((item) => ({ item, score: scoreItem(item, normalizedQuery, tokens) }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
      .slice(0, 8)
      .map((result) => result.item);
  }

  function setActiveResult(nextIndex) {
    const links = Array.from(resultsNode.querySelectorAll("[data-search-result]"));
    if (!links.length) {
      activeIndex = 0;
      return;
    }

    activeIndex = (nextIndex + links.length) % links.length;
    links.forEach((link, index) => {
      const isActive = index === activeIndex;
      link.classList.toggle("site-search__result--active", isActive);
      link.setAttribute("aria-selected", isActive ? "true" : "false");
      if (isActive && input) input.setAttribute("aria-activedescendant", link.id);
    });
  }

  function renderResults() {
    const results = rankedResults(input.value);
    resultsNode.innerHTML = results.map((item, index) => `
      <a class="site-search__result" id="site-search-option-${index}" role="option" href="${escapeHtml(item.url)}" data-search-result aria-selected="${index === 0 ? "true" : "false"}">
        <span class="site-search__result-type">${escapeHtml(item.type)}</span>
        <strong>${escapeHtml(item.title)}</strong>
        ${item.summary ? `<span>${escapeHtml(item.summary)}</span>` : ""}
      </a>
    `).join("");

    emptyNode.hidden = results.length !== 0;
    if (!results.length && input) input.removeAttribute("aria-activedescendant");
    setActiveResult(0);
  }

  async function loadIndex() {
    if (isLoaded) return;
    const response = await fetch("/search-index.json", { headers: { "Accept": "application/json" } });
    if (!response.ok) throw new Error("Search index failed to load");
    index = await response.json();
    isLoaded = true;
  }

  function setExpanded(state) {
    openButtons.forEach((button) => button.setAttribute("aria-expanded", state ? "true" : "false"));
    if (input) input.setAttribute("aria-expanded", state ? "true" : "false");
  }

  async function openSearch() {
    lastFocused = document.activeElement;
    root.hidden = false;
    document.body.classList.add("site-search-open");
    setExpanded(true);
    input.value = "";
    resultsNode.innerHTML = "";
    emptyNode.hidden = true;
    input.focus();

    try {
      await loadIndex();
      renderResults();
    } catch (error) {
      emptyNode.hidden = false;
      emptyNode.textContent = "Search is unavailable right now.";
    }
  }

  function closeSearch() {
    root.hidden = true;
    document.body.classList.remove("site-search-open");
    setExpanded(false);
    if (input) input.removeAttribute("aria-activedescendant");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  openButtons.forEach((button) => {
    button.addEventListener("click", openSearch);
  });

  if (closeButton) closeButton.addEventListener("click", closeSearch);
  if (overlay) overlay.addEventListener("click", closeSearch);
  if (input) input.addEventListener("input", renderResults);

  document.addEventListener("keydown", function(event) {
    const opensSearch = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
    if (opensSearch) {
      event.preventDefault();
      openSearch();
      return;
    }

    if (root.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeSearch();
      return;
    }

    if (event.key === "Tab" && dialog) {
      const focusable = Array.from(
        dialog.querySelectorAll('a[href], button, input, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveResult(activeIndex + 1);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveResult(activeIndex - 1);
      return;
    }

    if (event.key === "Enter") {
      const active = resultsNode.querySelector(".site-search__result--active");
      if (active) {
        event.preventDefault();
        active.click();
      }
    }
  });
})();
