(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let issues = null;
  let loadError = null;

  function issueCard(issue) {
    const col = ui.element("div", "col-12 col-lg-6");
    const card = ui.element("article", "card surface-card h-100");
    const body = ui.element("div", "card-body p-4");
    const top = ui.element("div", "d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3");
    top.append(ui.element("span", "small fw-bold text-secondary", ui.typeLabel(issue.issueType || issue.type)), ui.statusBadge(issue.status));
    const title = ui.element("h2", "h5");
    const link = ui.element("a", "issue-card-title", issue.title);
    link.href = "issue-details.html?id=" + encodeURIComponent(issue.id);
    title.append(link);
    const description = ui.element("p", "text-secondary issue-summary", issue.description);
    const district = ui.element("div", "meta-line", t("my.district", { district: ui.districtLabel(issue.district) }));
    const date = ui.element("div", "small text-secondary mt-2", ui.formatDate(issue.createdAt));
    body.append(top, title, description, district, date);
    if (issue.status !== "RESOLVED") {
      body.append(ui.element("div", "small fw-semibold mt-2", t("details.unresolvedDays", { n: ui.formatNumber(issue.daysUnresolved || 0) })));
    }
    if (issue.rejectionReason) {
      const reason = ui.element("div", "alert alert-warning mt-3 mb-0");
      reason.append(document.createTextNode(t("details.rejectionReason", { reason: "" })), document.createTextNode(issue.rejectionReason));
      body.append(reason);
    }
    card.append(body);
    col.append(card);
    return col;
  }

  function render() {
    ui.showAlert("my-issues-alert", loadError ? ui.errorText(loadError) : "", "danger");
    const list = document.getElementById("my-issues-list");
    list.replaceChildren();
    if (!issues) return;
    if (!issues.length) list.append(ui.element("div", "col-12 empty-state p-5 text-center", t("my.empty")));
    else issues.forEach(function (issue) { list.append(issueCard(issue)); });
  }

  document.addEventListener("DOMContentLoaded", async function () {
    if (!ui.requireLogin()) return;
    document.addEventListener("langchange", render);
    try {
      await ui.loadDistricts().catch(function () { return null; });
      issues = await window.JonoshorApi.request("/api/issues/my");
    }
    catch (error) { loadError = error; }
    render();
  });
}());
