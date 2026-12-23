(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let pendingIssues = null;
  let flags = [];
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
      const keyPrefix = targetId === "claim-status-stats" ? "claimStatus." : (targetId === "status-stats" ? "status." : "type.");
      body.append(ui.element("div", "small text-secondary", t(keyPrefix + key)), ui.element("div", "stat-number", ui.formatNumber(values[key] || 0)));
      card.append(body);
      col.append(card);
      target.append(col);
    });
  }

  function renderFlags() {
    const target = document.getElementById("admin-flags"); target.replaceChildren();
    if (!flags.length) { target.append(ui.element("div", "col-12 empty-state p-4", t("admin.emptyFlags"))); return; }
    flags.forEach(function (flag) {
      const col = ui.element("div", "col-12 col-xl-6"); const card = ui.element("article", "card surface-card h-100"); const body = ui.element("div", "card-body p-4");
      const top = ui.element("div", "d-flex flex-wrap justify-content-between gap-2 mb-2");
      top.append(ui.element("span", "system-tag", t("flagTarget." + flag.targetType)), ui.element("span", "badge text-bg-secondary", t("flagStatus." + flag.status)));
      body.append(top, ui.element("p", "detail-description", flag.reason));
      if (flag.reporterName) body.append(ui.element("div", "small text-secondary mb-2", t("admin.flagReporter", { name: flag.reporterName })));
      if (flag.resolutionNote) body.append(ui.element("p", "small text-secondary", flag.resolutionNote));
      const targetLink = ui.element("a", "btn btn-sm btn-outline-secondary", t("admin.openFlagged"));
      targetLink.href = flag.targetType === "CLAIM" ? "claim-details.html?id=" + encodeURIComponent(flag.targetId)
        : (flag.targetType === "ISSUE" ? "issue-details.html?id=" + encodeURIComponent(flag.targetId)
          : (flag.relatedClaimId ? "claim-details.html?id=" + encodeURIComponent(flag.relatedClaimId) : "verifier.html"));
      body.append(targetLink);
      if (flag.status === "OPEN") {
        const actions = ui.element("div", "d-flex gap-2 mt-3");
        [["RESOLVED", "admin.resolveFlag"], ["DISMISSED", "admin.dismissFlag"]].forEach(function (action) {
          const button = ui.element("button", "btn btn-sm btn-outline-primary", t(action[1])); button.type = "button";
          button.addEventListener("click", async function () {
            const note = window.prompt(t("admin.resolutionNote")); if (!note || !note.trim()) return;
            try { await window.JonoshorApi.request("/api/admin/flags/" + flag.id + "/resolve", { method: "PUT", body: { status: action[0], resolutionNote: note.trim() } }); await loadAdmin(); }
            catch (requestError) { loadError = requestError; render(); }
          }); actions.append(button);
        }); body.append(actions);
      }
      card.append(body); col.append(card); target.append(col);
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
      renderStats("claim-status-stats", stats.claimCountsByStatus || {}, Object.keys(stats.claimCountsByStatus || {}));
      renderStats("type-stats", stats.countsByType, Object.keys(stats.countsByType));
    }
    renderFlags();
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
        window.JonoshorApi.request("/api/admin/issues/pending"),
        window.JonoshorApi.request("/api/admin/flags")
      ]);
      stats = responses[0];
      pendingIssues = responses[1];
      flags = responses[2];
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
