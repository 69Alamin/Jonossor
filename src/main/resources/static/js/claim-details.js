(function () {
  "use strict";
  const ui = window.JonoshorUi;
  const id = new URLSearchParams(window.location.search).get("id");
  let claim = null;
  let error = null;
  let notice = null;

  function badge(status) {
    const classes = { UNVERIFIED: "claim-status-unverified", UNDER_REVIEW: "claim-status-review", VERIFIED_TRUE: "claim-status-true", FALSE: "claim-status-false", MISLEADING: "claim-status-misleading" };
    return ui.element("span", "status-badge " + (classes[status] || "claim-status-unverified"), t("claimStatus." + status));
  }
  function safeLink(url, key) {
    const href = ui.safeHttpUrl(url); if (!href) return null;
    const link = ui.element("a", "link-break", t(key)); link.href = href; link.target = "_blank"; link.rel = "noopener noreferrer"; return link;
  }
  function renderClaim() {
    if (!claim) return;
    const article = ui.element("section", "card surface-card detail-header");
    const body = ui.element("div", "card-body p-4 p-lg-5");
    const top = ui.element("div", "d-flex flex-wrap align-items-center gap-2 mb-3");
    top.append(badge(claim.status));
    if (claim.level) top.append(ui.element("span", "system-tag", t("verificationLevel." + claim.level)));
    const heading = ui.element("h1", "display-6 fw-bold", claim.text);
    const meta = ui.element("div", "d-flex flex-wrap gap-3 meta-line mt-3");
    meta.append(ui.element("span", "", t("claimDetails.created", { date: ui.formatDate(claim.createdAt) })));
    if (claim.submittedByName) meta.append(ui.element("span", "", t("claimDetails.submitted", { name: claim.submittedByName })));
    body.append(top, heading, meta);
    const source = safeLink(claim.originalUrl, "claimDetails.original"); if (source) { const wrap = ui.element("div", "mt-3"); wrap.append(source); body.append(wrap); }
    if (claim.issueId) {
      const issue = ui.element("a", "btn btn-outline-secondary btn-sm mt-3", t("claimDetails.issue"));
      issue.href = "issue-details.html?id=" + encodeURIComponent(claim.issueId); body.append(issue);
    }
    const auth = window.JonoshorApi.getAuth();
    if (auth && auth.token) {
      const flag = ui.element("button", "btn btn-outline-danger btn-sm mt-3 ms-2", t("claimDetails.flag")); flag.type = "button";
      flag.addEventListener("click", async function () {
        const reason = window.prompt(t("claimDetails.flagPrompt")); if (!reason || !reason.trim()) return;
        try { await window.JonoshorApi.request("/api/flags", { method: "POST", body: { targetType: "CLAIM", targetId: claim.id, reason: reason.trim() } }); notice = { key: "claimDetails.flagged" }; render(); }
        catch (requestError) { error = requestError; render(); }
      }); body.append(flag);
    }
    article.append(body); document.getElementById("claim-content").replaceChildren(article);
  }
  function renderEvidence() {
    const list = document.getElementById("claim-evidence"); list.replaceChildren();
    if (!claim) return;
    if (!claim.evidence.length) { list.append(ui.element("div", "col-12 empty-state p-4", t("claimDetails.noEvidence"))); return; }
    claim.evidence.forEach(function (item) {
      const col = ui.element("div", "col-12 col-md-6"); const card = ui.element("article", "card h-100"); const body = ui.element("div", "card-body");
      const description = ui.element("p", "detail-description mb-2", item.description);
      const status = ui.element("span", item.approved ? "system-tag" : "badge text-bg-warning", t(item.approved ? "claimDetails.approved" : "claimDetails.pending"));
      body.append(status, description);
      if (item.contentType && item.contentType.indexOf("image/") === 0) {
        const image = ui.element("img", "img-fluid rounded border mb-2"); image.src = item.fileUrl; image.alt = item.originalFileName || t("verifier.file"); body.append(image);
      }
      const link = item.fileUrl ? safeLink(item.fileUrl, "verifier.file") : safeLink(item.url, "verifier.link"); if (link) body.append(link);
      const archive = safeLink(item.archiveUrl, "claimDetails.archive"); if (archive) { const line = ui.element("div", "mt-2"); line.append(archive); body.append(line); }
      card.append(body); col.append(card); list.append(col);
    });
  }
  function renderSources() {
    const list = document.getElementById("claim-sources"); list.replaceChildren();
    if (!claim) return;
    if (!claim.sources.length) { list.append(ui.element("div", "col-12 empty-state p-4", t("claimDetails.noSources"))); return; }
    claim.sources.forEach(function (source) {
      const col = ui.element("div", "col-12 col-md-6"); const card = ui.element("article", "card h-100"); const body = ui.element("div", "card-body");
      body.append(ui.element("h3", "h5", source.name), ui.element("div", "small text-secondary mb-2", t("sourceType." + source.type)),
        ui.element("p", "mb-2", t("claimDetails.reliability", { n: ui.formatNumber(source.reliabilityScore) })));
      const link = safeLink(source.url, "sources.url"); if (link) body.append(link);
      if (source.note) body.append(ui.element("p", "detail-description small mt-2 mb-0", source.note));
      card.append(body); col.append(card); list.append(col);
    });
  }
  function renderHistory() {
    const list = document.getElementById("claim-history"); list.replaceChildren();
    if (!claim) return;
    if (!claim.history.length) { list.append(ui.element("li", "empty-state p-4", t("claimDetails.noHistory"))); return; }
    claim.history.forEach(function (record) {
      const item = ui.element("li", "timeline-item");
      item.append(ui.element("time", "small text-secondary", ui.formatDate(record.createdAt)), ui.element("h3", "h5 mt-2", t("claimStatus." + record.verdict)),
        ui.element("p", "timeline-details mb-2", record.explanation === "SYSTEM_REOPEN_CORRECTION" ? t("claimDetails.reopenExplanation") : record.explanation));
      if (record.verifierName) item.append(ui.element("div", "small text-secondary", t("claimDetails.verifier", { name: record.verifierName })));
      if (record.level) item.append(ui.element("div", "small text-secondary", t("verificationLevel." + record.level)));
      if (record.supersedesId) item.append(ui.element("div", "small text-warning mt-1", t("claimDetails.supersedes", { id: record.supersedesId })));
      list.append(item);
    });
  }
  function render() {
    ui.showAlert("claim-details-alert", error ? ui.errorText(error) : (notice ? t(notice.key) : ""), error ? "danger" : "success");
    renderClaim(); renderEvidence(); renderSources(); renderHistory();
  }
  async function load() {
    if (!id) { error = { i18nKey: "msg.notFound" }; render(); return; }
    try { claim = await window.JonoshorApi.request("/api/claims/" + encodeURIComponent(id)); }
    catch (requestError) { error = requestError; }
    render();
  }
  document.addEventListener("DOMContentLoaded", function () { document.addEventListener("langchange", render); load(); });
}());
