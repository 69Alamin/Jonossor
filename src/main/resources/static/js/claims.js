(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let page = 0;
  let result = null;
  let error = null;

  function claimBadge(status) {
    const classes = { UNVERIFIED: "claim-status-unverified", UNDER_REVIEW: "claim-status-review", VERIFIED_TRUE: "claim-status-true", FALSE: "claim-status-false", MISLEADING: "claim-status-misleading" };
    return ui.element("span", "status-badge " + (classes[status] || "claim-status-unverified"), t("claimStatus." + status));
  }

  function claimCard(claim) {
    const col = ui.element("div", "col-12 col-xl-6");
    const card = ui.element("article", "card surface-card issue-card h-100");
    const body = ui.element("div", "card-body p-4");
    const top = ui.element("div", "d-flex align-items-center justify-content-between gap-2 mb-3");
    top.append(claimBadge(claim.status), ui.element("span", "small text-secondary", ui.formatDate(claim.updatedAt)));
    const text = ui.element("p", "claim-card-text detail-description", claim.text);
    const details = ui.element("a", "btn btn-outline-primary btn-sm", t("claims.details"));
    details.href = "claim-details.html?id=" + encodeURIComponent(claim.id);
    body.append(top, text);
    if (claim.issueId) body.append(ui.element("div", "small text-secondary mb-3", t("claims.issue", { id: claim.issueId })));
    body.append(details);
    card.append(body); col.append(card); return col;
  }

  function pagination() {
    const list = document.getElementById("claims-pagination");
    list.replaceChildren();
    if (!result || result.totalPages < 2) return;
    const add = function (label, target, disabled, active) {
      const item = ui.element("li", "page-item" + (disabled ? " disabled" : "") + (active ? " active" : ""));
      const button = ui.element("button", "page-link", label); button.type = "button"; button.disabled = disabled;
      button.addEventListener("click", function () { page = target; loadClaims(); }); item.append(button); list.append(item);
    };
    add(t("claims.previous"), Math.max(0, page - 1), page === 0, false);
    for (let index = 0; index < result.totalPages; index++) add(ui.formatNumber(index + 1), index, false, index === page);
    add(t("claims.next"), Math.min(result.totalPages - 1, page + 1), page >= result.totalPages - 1, false);
  }

  function render() {
    ui.showAlert("claims-alert", error ? ui.errorText(error) : "", "danger");
    const list = document.getElementById("claims-list"); list.replaceChildren();
    document.getElementById("claims-count").textContent = result ? t("claims.count", { n: ui.formatNumber(result.totalElements) }) : "";
    if (result && result.content.length) result.content.forEach(function (claim) { list.append(claimCard(claim)); });
    else if (result && !error) list.append(ui.element("div", "col-12 empty-state p-4", t("claims.empty")));
    pagination();
  }

  async function loadClaims() {
    const params = new URLSearchParams({ page: String(page), size: "10" });
    const keyword = document.getElementById("claim-keyword").value.trim();
    const status = document.getElementById("claim-status").value;
    if (keyword) params.set("keyword", keyword);
    if (status) params.set("status", status);
    error = null; render();
    try { result = await window.JonoshorApi.request("/api/claims?" + params.toString()); }
    catch (requestError) { error = requestError; result = null; }
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("claim-search-form").addEventListener("submit", function (event) { event.preventDefault(); page = 0; loadClaims(); });
    document.addEventListener("langchange", render);
    loadClaims();
  });
}());
