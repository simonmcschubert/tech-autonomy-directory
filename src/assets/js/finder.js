// Finder on /tools/: filters and ranks offerings in the browser from the data
// inlined by src/tools/index.njk (same records as /api/v2/offerings.json).
import { findOfferings, optionsFor } from "./filters.mjs";

(function () {
  "use strict";
  var dataEl = document.getElementById("finder-data");
  var form = document.getElementById("finder-form");
  var list = document.getElementById("finder-results");
  var count = document.getElementById("finder-count");
  if (!dataEl || !form || !list) return;
  var data = JSON.parse(dataEl.textContent);
  data.filters.forEach(function (field) {
    if (field.type === "choice" || field.type === "price") return;
    var select = form.elements[field.id];
    optionsFor(field, data.offerings).forEach(function (value) {
      select.add(new Option(value === "none" ? "None" : value, value));
    });
  });

  function weights() {
    var w = {};
    data.areas.forEach(function (a) {
      w[a.id] = parseFloat(form.elements["w_" + a.id].value);
    });
    return w;
  }

  function pct(v) {
    return v === null || v === undefined ? "–" : Math.round(v * 100) + "%";
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function readState() {
    var musts = Array.prototype.slice.call(form.querySelectorAll('input[name="must"]:checked')).map(function (i) { return i.value; });
    var filters = {};
    data.filters.forEach(function (field) {
      var value = form.elements[field.id].value;
      if (value !== "") filters[field.id] = field.type === "price" ? Number(value) : value;
    });
    return {
      category: form.elements.category.value,
      deployment: form.elements.deployment.value,
      eu_headquarters: form.elements.eu_hq.checked,
      must_have: musts,
      filters: filters,
      weights: weights()
    };
  }

  function writeUrl(state) {
    var params = new URLSearchParams();
    if (state.category) params.set("category", state.category);
    if (state.deployment) params.set("deployment", state.deployment);
    if (state.eu_headquarters) params.set("eu_hq", "1");
    if (state.must_have.length) params.set("must", state.must_have.join(","));
    Object.keys(state.filters).forEach(function (id) { params.set(id, state.filters[id]); });
    var custom = data.areas.some(function (a) { return state.weights[a.id] !== 1; });
    if (custom) params.set("w", data.areas.map(function (a) { return state.weights[a.id]; }).join(","));
    var qs = params.toString();
    history.replaceState(null, "", qs ? "?" + qs : location.pathname);
  }

  function readUrl() {
    var params = new URLSearchParams(location.search);
    if (params.get("category")) form.elements.category.value = params.get("category");
    if (params.get("deployment")) form.elements.deployment.value = params.get("deployment");
    form.elements.eu_hq.checked = params.get("eu_hq") === "1";
    var musts = (params.get("must") || "").split(",");
    form.querySelectorAll('input[name="must"]').forEach(function (i) { i.checked = musts.indexOf(i.value) >= 0; });
    data.filters.forEach(function (field) {
      // Preserve links from when the new choice filters were scored must-haves.
      var value = params.get(field.id) || (field.type === "choice" && musts.includes(field.id) ? "yes" : "");
      if (!value) return;
      var input = form.elements[field.id];
      input.value = value;
      if (!input.value) input.value = "";
      input.closest("details").open = true;
    });
    var w = (params.get("w") || "").split(",");
    if (w.length === data.areas.length) data.areas.forEach(function (a, n) { setWeight(a.id, parseFloat(w[n])); });
    if (form.querySelector('input[name="must"]:checked')) form.querySelector(".musts").open = true;
  }

  function setWeight(area, value) {
    var input = form.elements["w_" + area];
    if (!input || isNaN(value)) return;
    input.value = value;
    input.nextElementSibling.textContent = value;
  }

  function render() {
    var state = readState();
    writeUrl(state);
    var rows = findOfferings(data.offerings, data.filters, state, state.weights);
    count.textContent = rows.length + " of " + data.offerings.length + " offerings match.";
    list.innerHTML = rows.map(function (r) {
      var o = r.o;
      var bars = data.areas.map(function (a) {
        var s = o.areas[a.id] || {};
        var width = s.shown ? Math.round(s.score * 100) : 0;
        return '<li class="area' + (s.shown ? "" : " area--hidden") + '"><span class="area__label">' + esc(a.label) +
          '</span><span class="area__bar" aria-hidden="true"><span style="width:' + width + '%"></span></span><span class="area__score">' +
          (s.shown ? pct(s.score) : "–") + '</span><span class="area__cov">' + s.known + "/" + s.applicable + " checked</span></li>";
      }).join("");
      return '<li class="result"><div class="result__head"><h2><a href="' + esc(o.url) + "#" + esc(o.id) + '">' + esc(o.label) + "</a></h2>" +
        '<span class="fit" title="Fit with your priorities">' + (o.checked ? "Fit " + pct(r.fit) : "Not checked") + "</span></div>" +
        '<p class="muted">' + esc(o.category_label) + " · " + esc(o.deployment_label) + "</p>" +
        (o.checked ? '<ul class="areas">' + bars + "</ul>" : "") + "</li>";
    }).join("") || '<li class="result muted">No offering matches. Clear a filter or widen the scope.</li>';
  }

  form.addEventListener("input", function (e) {
    if (e.target.type === "range") e.target.nextElementSibling.textContent = e.target.value;
    render();
  });
  form.querySelectorAll("[data-preset]").forEach(function (button) {
    button.addEventListener("click", function () {
      var preset = data.presets.filter(function (p) { return p.id === button.dataset.preset; })[0];
      if (!preset) return;
      Object.keys(preset.weights).forEach(function (area) { setWeight(area, preset.weights[area]); });
      render();
    });
  });
  readUrl();
  render();
})();
