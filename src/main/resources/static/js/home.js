(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let currentPage = 0;
  let lastResult = null;
  let lastError = null;

  function renderIssue(issue) {
    const col = ui.element("div", "col-12 col-md-6 col-xl-4");
    const card = ui.element("article", "card surface-card issue-card");
    const body = ui.element("div", "card-body d-flex flex-column p-4");
    const top = ui.element("div", "d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3");
    top.append(ui.element("span", "small fw-bold text-secondary", ui.typeLabel(issue.issueType || issue.type)), ui.statusBadge(issue.status));
    const title = ui.element("a", "h5 issue-card-title mb-2", issue.title);
    title.href = "issue-details.html?id=" + encodeURIComponent(issue.id);
    const description = ui.element("p", "text-secondary issue-summary flex-grow-1", issue.description);
    const district = ui.element("div", "meta-line", t("details.district", { district: ui.districtLabel(issue.district) }));
    const unresolved = issue.status !== "RESOLVED"
      ? ui.element("div", "small fw-semibold mt-2", t("details.unresolvedDays", { n: ui.formatNumber(issue.daysUnresolved || 0) })) : null;
    const footer = ui.element("div", "d-flex justify-content-between align-items-center mt-3 pt-3 border-top");
    footer.append(ui.element("span", "small text-secondary", ui.formatDate(issue.createdAt)));
    const readLink = ui.element("a", "btn btn-sm btn-outline-primary", t("home.details"));
    readLink.href = title.href;
    footer.append(readLink);
    body.append(top, title, description, district);
    if (unresolved) body.append(unresolved);
    body.append(footer);
    card.append(body);
    col.append(card);
    return col;
  }

  function renderPagination(totalPages) {
    const list = document.getElementById("pagination");
    list.replaceChildren();
    if (totalPages < 2) return;
    const addButton = function (label, page, disabled, active, ariaKey) {
      const item = ui.element("li", "page-item" + (disabled ? " disabled" : "") + (active ? " active" : ""));
      const button = ui.element("button", "page-link", label);
      button.type = "button";
      button.disabled = disabled;
      if (ariaKey) button.setAttribute("aria-label", t(ariaKey));
      button.addEventListener("click", function () { loadIssues(page); });
      item.append(button);
      list.append(item);
    };
    addButton("‹", currentPage - 1, currentPage === 0, false, "home.previousPage");
    const start = Math.max(0, Math.min(currentPage - 2, totalPages - 5));
    const end = Math.min(totalPages, start + 5);
    for (let page = start; page < end; page += 1) addButton(ui.formatNumber(page + 1), page, false, page === currentPage);
    addButton("›", currentPage + 1, currentPage >= totalPages - 1, false, "home.nextPage");
  }

  function renderResult() {
    const container = document.getElementById("issue-list");
    container.replaceChildren();
    if (lastError) {
      ui.showAlert("home-alert", ui.errorText(lastError), "danger");
      document.getElementById("result-count").textContent = "";
      return;
    }
    ui.showAlert("home-alert", "", "info");
    if (!lastResult) return;
    document.getElementById("result-count").textContent = t("home.resultCount", { n: ui.formatNumber(lastResult.totalElements) });
    if (!lastResult.content.length) {
      container.append(ui.element("div", "col-12 empty-state p-5 text-center", t("home.empty")));
    } else {
      lastResult.content.forEach(function (issue) { container.append(renderIssue(issue)); });
    }
    renderPagination(lastResult.totalPages);
  }

  function searchParams() {
    const params = new URLSearchParams();
    new FormData(document.getElementById("search-form")).forEach(function (value, key) {
      if (String(value).trim()) params.set(key, String(value).trim());
    });
    params.set("page", String(currentPage));
    params.set("size", "9");
    return params;
  }

  async function loadIssues(page) {
    currentPage = page;
    lastError = null;
    lastResult = null;
    renderResult();
    try {
      lastResult = await window.JonoshorApi.request("/api/issues?" + searchParams().toString());
    } catch (error) {
      lastError = error;
    }
    renderResult();
  }

  document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("search-form");
    form.addEventListener("submit", function (event) { event.preventDefault(); loadIssues(0); });
    document.getElementById("clear-search").addEventListener("click", function () {
      form.reset();
      loadIssues(0);
    });
    document.addEventListener("langchange", renderResult);
    document.getElementById("district").dataset.districtSelect = "true";
    document.getElementById("type").dataset.typeSelect = "true";
    try {
      await Promise.all([
        ui.fillDistrictSelect(document.getElementById("district"), "home.allDistricts"),
        ui.fillIssueTypeSelect(document.getElementById("type"), "filter.allTypes")
      ]);
    } catch (error) {
      lastError = error;
      renderResult();
    }
    loadIssues(0);
  });
}());
