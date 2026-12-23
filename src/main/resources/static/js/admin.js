(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let pendingIssues = null;
  let stats = null;
  let loadError = null;
  let rejectError = null;
  let rejectIssueId = null;

  function renderStats(targetId, values, keys) {
    const target = document.getElementById(targetId);
    target.replaceChildren();
    keys.forEach(function (key) {
      const col = ui.element("div", "col-6 col-md-4 col-xl-3");
      const card = ui.element("div", "card surface-card stat-card");
      const body = ui.element("div", "card-body");
      const keyPrefix = targetId === "status-stats" ? "status." : "type.";
      body.append(ui.element("div", "small text-secondary", t(keyPrefix + key)), ui.element("div", "stat-number", ui.formatNumber(values[key] || 0)));
      card.append(body);
      col.append(card);
      target.append(col);
    });
  }

  function pendingCard(issue) {
    const col = ui.element("div", "col-12 col-xl-6");
    const card = ui.element("article", "card surface-card h-100");
    const body = ui.element("div", "card-body p-4");
    const top = ui.element("div", "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3");
    top.append(ui.element("span", "small fw-bold text-secondary", ui.typeLabel(issue.issueType || issue.type)), ui.statusBadge(issue.status));
    const title = ui.element("h3", "h5", issue.title);
    const details = ui.element("p", "text-secondary issue-summary", issue.description);
    const metadata = ui.element("div", "meta-line mb-3", t("admin.districtSubmitter", {
      district: ui.districtLabel(issue.district), name: issue.submittedByName || t("admin.unknownName")
    }));
    const actions = ui.element("div", "d-flex flex-wrap gap-2");
    const approve = ui.element("button", "btn btn-success btn-sm", t("admin.approve"));
    approve.type = "button";
    approve.addEventListener("click", async function () {
      approve.disabled = true;
      try {
        await window.JonoshorApi.request("/api/admin/issues/" + encodeURIComponent(issue.id) + "/approve", { method: "PUT" });
        await loadAdmin();
      } catch (error) {
        loadError = error;
        render();
      }
    });
    const reject = ui.element("button", "btn btn-outline-danger btn-sm", t("admin.reject"));
    reject.type = "button";
    reject.addEventListener("click", function () {
      rejectIssueId = issue.id;
      document.getElementById("reject-reason").value = "";
      rejectError = null;
      ui.showAlert("reject-alert", "", "info");
      bootstrap.Modal.getOrCreateInstance(document.getElementById("reject-modal")).show();
    });
    const detailsLink = ui.element("a", "btn btn-outline-secondary btn-sm", t("admin.details"));
    detailsLink.href = "issue-details.html?id=" + encodeURIComponent(issue.id);
    actions.append(approve, reject, detailsLink);
    body.append(top, title, details, metadata, actions);
    card.append(body);
    col.append(card);
    return col;
  }

  function render() {
    ui.showAlert("admin-alert", loadError ? ui.errorText(loadError) : "", "danger");
    ui.showAlert("reject-alert", rejectError ? ui.errorText(rejectError) : "", "danger");
    if (stats) {
      renderStats("status-stats", stats.countsByStatus, Object.keys(stats.countsByStatus));
      renderStats("type-stats", stats.countsByType, Object.keys(stats.countsByType));
    }
    const list = document.getElementById("pending-list");
    list.replaceChildren();
    if (!pendingIssues) return;
    if (!pendingIssues.length) list.append(ui.element("div", "col-12 empty-state p-4", t("admin.emptyPending")));
    else pendingIssues.forEach(function (issue) { list.append(pendingCard(issue)); });
  }

  async function loadAdmin() {
    loadError = null;
    render();
    try {
      await ui.loadDistricts().catch(function () { return null; });
      const responses = await Promise.all([
        window.JonoshorApi.request("/api/admin/stats"),
        window.JonoshorApi.request("/api/admin/issues/pending")
      ]);
      stats = responses[0];
      pendingIssues = responses[1];
    } catch (error) { loadError = error; }
    render();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (!ui.requireAdmin()) return;
    document.addEventListener("langchange", render);
    document.getElementById("refresh-pending").addEventListener("click", loadAdmin);
    document.getElementById("reject-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      if (!ui.validateLocalizedForm(form)) return;
      const reason = document.getElementById("reject-reason").value.trim();
      try {
        await window.JonoshorApi.request("/api/admin/issues/" + encodeURIComponent(rejectIssueId) + "/reject", {
          method: "PUT", body: { reason: reason }
        });
        bootstrap.Modal.getOrCreateInstance(document.getElementById("reject-modal")).hide();
        rejectError = null;
        await loadAdmin();
      } catch (error) { rejectError = error; render(); }
    });
    loadAdmin();
  });
}());
