(function () {
  "use strict";
  const ui = window.JonoshorUi;
  const nextStatuses = {
    REPORTED: ["UNDER_INVESTIGATION", "STALLED"],
    UNDER_INVESTIGATION: ["IN_COURT", "RESOLVED", "STALLED"],
    IN_COURT: ["RESOLVED", "STALLED"],
    STALLED: ["UNDER_INVESTIGATION", "IN_COURT"]
  };
  const specificFields = {
    CORRUPTION: [["estimatedAmountBdt", "details.estimatedAmount"], ["accusedOrganization", "details.organization"]],
    CRIME: [["crimeType", "details.crimeType"], ["policeCaseNumber", "details.policeCaseNumber"]],
    FAKE_NEWS: [["claimText", "details.claimText"], ["spreadPlatform", "details.spreadPlatform"]],
    PUBLIC_SERVICE: [["affectedAuthority", "details.authority"], ["affectedPeopleCount", "details.affectedPeople"]]
  };
  const issueId = new URLSearchParams(window.location.search).get("id");
  let currentIssue = null;
  let currentTimeline = [];
  let loadError = null;
  let timelineAlert = null;
  let statusAlert = null;
  let relatedClaims = [];
  let issueActionError = null;
  let issueActionNotice = null;

  function externalLink(value, labelKey) {
    const href = ui.safeHttpUrl(value);
    if (!href) return null;
    const link = ui.element("a", "link-break", t(labelKey));
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function detailRow(labelKey, value) {
    if (value === null || value === undefined || value === "") return null;
    const wrapper = ui.element("div", "col-12 col-md-6");
    wrapper.append(ui.element("div", "small text-secondary", t(labelKey)), ui.element("div", "fw-semibold text-break", value));
    return wrapper;
  }

  function renderIssue(issue) {
    const article = ui.element("section", "card surface-card detail-header");
    const body = ui.element("div", "card-body p-4 p-lg-5");
    const top = ui.element("div", "d-flex flex-wrap align-items-center gap-2 mb-3");
    top.append(ui.element("span", "small fw-bold text-secondary", ui.typeLabel(issue.issueType || issue.type)), ui.statusBadge(issue.status));
    const title = ui.element("h1", "display-6 fw-bold", issue.title);
    const description = ui.element("p", "detail-description text-secondary mt-3 mb-4", issue.description);
    const meta = ui.element("div", "d-flex flex-wrap gap-3 meta-line mb-4");
    meta.append(ui.element("span", "", t("details.district", { district: ui.districtLabel(issue.district) })));
    meta.append(ui.element("span", "", t("details.created", { date: ui.formatDate(issue.createdAt) })));
    if (issue.status !== "RESOLVED") {
      meta.append(ui.element("span", "fw-semibold text-dark", t("details.unresolvedDays", { n: ui.formatNumber(issue.daysUnresolved || 0) })));
    }
    meta.append(ui.element("span", "fw-semibold text-dark", t("details.severity", { n: ui.formatNumber(issue.severity) })));
    const fields = ui.element("div", "row g-3 border-top pt-3");
    (specificFields[issue.issueType || issue.type] || []).forEach(function (field) {
      let value = issue[field[0]];
      if (field[0] === "estimatedAmountBdt" && value !== null && value !== undefined) {
        value = ui.formatNumber(value) + " " + t("currency.bdt");
      } else if (field[0] === "affectedPeopleCount" && value !== null && value !== undefined) {
        value = ui.formatNumber(value);
      }
      const row = detailRow(field[1], value);
      if (row) fields.append(row);
    });
    const source = externalLink(issue.sourceLink, "details.mainSource");
    body.append(top, title, description, meta);
    if (fields.childElementCount) body.append(fields);
    if (source) {
      const sourceWrap = ui.element("div", "mt-4");
      sourceWrap.append(source);
      body.append(sourceWrap);
    }
    if (issue.rejectionReason) {
      const rejection = ui.element("div", "alert alert-warning mt-4 mb-0");
      rejection.append(document.createTextNode(t("details.rejectionReason", { reason: issue.rejectionReason })));
      body.append(rejection);
    }
    article.append(body);
    const auth = window.JonoshorApi.getAuth();
    if (auth && auth.token) {
      const actions = ui.element("div", "d-flex flex-wrap gap-2 mt-3");
      const flag = ui.element("button", "btn btn-outline-danger btn-sm", t("issue.flag")); flag.type = "button";
      flag.addEventListener("click", async function () {
        const reason = window.prompt(t("flag.promptIssue")); if (!reason || !reason.trim()) return;
        try {
          await window.JonoshorApi.request("/api/flags", { method: "POST", body: { targetType: "ISSUE", targetId: currentIssue.id, reason: reason.trim() } });
          issueActionError = null; issueActionNotice = "claimDetails.flagged"; renderAll();
        } catch (error) { issueActionError = error; renderAll(); }
      });
      actions.append(flag);
      body.append(actions);
    }
    document.getElementById("issue-content").replaceChildren(article);
  }

  function renderRelatedClaims() {
    ui.showAlert("issue-claims-alert", issueActionError ? ui.errorText(issueActionError) : (issueActionNotice ? t(issueActionNotice) : ""), issueActionError ? "danger" : "success");
    const list = document.getElementById("issue-claims-list");
    list.replaceChildren();
    if (!relatedClaims.length) { list.append(ui.element("div", "col-12 empty-state p-3", t("issue.noClaims"))); return; }
    relatedClaims.forEach(function (claim) {
      const col = ui.element("div", "col-12 col-lg-6"); const card = ui.element("article", "card h-100"); const body = ui.element("div", "card-body");
      const claimLink = ui.element("a", "h5 issue-card-title", claim.text); claimLink.href = "claim-details.html?id=" + encodeURIComponent(claim.id);
      const statusClasses = { UNVERIFIED: "claim-status-unverified", UNDER_REVIEW: "claim-status-review", VERIFIED_TRUE: "claim-status-true", FALSE: "claim-status-false", MISLEADING: "claim-status-misleading" };
      body.append(ui.element("span", "status-badge " + (statusClasses[claim.status] || "claim-status-unverified"), t("claimStatus." + claim.status)), claimLink);
      card.append(body); col.append(card); list.append(col);
    });
  }

  function systemText(entry) {
    const key = entry.systemKey;
    if (!key) return { title: entry.title, details: entry.details };
    if (key === "ISSUE_REPORTED" || key === "ISSUE_APPROVED") {
      return { title: t("timeline.system." + key), details: t("timeline.system." + key + ".details") };
    }
    if (key === "ISSUE_REJECTED") return { title: t("timeline.system.ISSUE_REJECTED"), details: entry.details };
    if (key.indexOf("STATUS_CHANGED_") === 0) {
      const code = key.substring("STATUS_CHANGED_".length);
      const status = t("status." + code);
      const titleKey = "timeline.system." + key;
      const title = I18N[document.documentElement.lang][titleKey]
        ? t(titleKey) : t("timeline.system.STATUS_CHANGED", { status: status });
      const details = entry.details ? entry.details : t("timeline.system.STATUS_CHANGED.details", { status: status });
      return { title: title, details: details };
    }
    const fallbackTitle = I18N[document.documentElement.lang]["timeline.system." + key];
    return fallbackTitle ? { title: fallbackTitle, details: entry.details } : { title: entry.title, details: entry.details };
  }

  function renderTimeline(entries) {
    const list = document.getElementById("timeline-list");
    list.replaceChildren();
    document.getElementById("timeline-count").textContent = t("details.timelineCount", { n: ui.formatNumber(entries.length) });
    if (!entries.length) {
      list.append(ui.element("li", "empty-state p-4", t("details.emptyTimeline")));
      return;
    }
    entries.forEach(function (entry) {
      const item = ui.element("li", "timeline-item");
      const top = ui.element("div", "d-flex flex-wrap align-items-center gap-2 mb-1");
      top.append(ui.element("time", "small text-secondary", ui.formatDate(entry.entryDate)));
      if (entry.systemGenerated) top.append(ui.element("span", "system-tag", t("details.system")));
      const translated = entry.systemGenerated ? systemText(entry) : { title: entry.title, details: entry.details };
      const heading = ui.element("h3", "h5 mb-2", translated.title);
      const details = ui.element("p", "timeline-details text-secondary mb-2", translated.details);
      const by = entry.addedByName ? ui.element("div", "small text-secondary", t("details.addedBy", { name: entry.addedByName })) : null;
      item.append(top, heading, details);
      if (by) item.append(by);
      const source = externalLink(entry.sourceLink, "details.timelineSource");
      if (source) item.append(source);
      list.append(item);
    });
  }

  function renderStatusOptions() {
    if (!currentIssue) return;
    const auth = window.JonoshorApi.getAuth();
    const canChange = auth && (auth.role === "ADMIN" || auth.role === "VERIFIER") && currentIssue.publiclyVisible;
    const options = canChange ? (nextStatuses[currentIssue.status] || []) : [];
    const section = document.getElementById("status-section");
    if (!options.length) { section.classList.add("d-none"); return; }
    section.classList.remove("d-none");
    const select = document.getElementById("next-status");
    const selected = select.value;
    select.replaceChildren();
    options.forEach(function (status) {
      const option = ui.element("option", "", ui.statusLabel(status));
      option.value = status;
      select.append(option);
    });
    if (options.includes(selected)) select.value = selected;
  }

  function configureRoleActions() {
    const auth = window.JonoshorApi.getAuth();
    const allowed = auth && (auth.role === "ADMIN" || auth.role === "VERIFIER") && currentIssue && currentIssue.publiclyVisible;
    document.getElementById("timeline-form-section").classList.toggle("d-none", !allowed);
    renderStatusOptions();
  }

  function renderAlerts() {
    ui.showAlert("details-alert", loadError ? ui.errorText(loadError) : "", loadError ? "danger" : "info");
    ui.showAlert("timeline-alert", timelineAlert ? (timelineAlert.error ? ui.errorText(timelineAlert.error) : t(timelineAlert.key)) : "",
      timelineAlert && timelineAlert.error ? "danger" : "success");
    ui.showAlert("status-alert", statusAlert ? (statusAlert.error ? ui.errorText(statusAlert.error) : t(statusAlert.key)) : "",
      statusAlert && statusAlert.error ? "danger" : "success");
  }

  function renderAll() {
    renderAlerts();
    if (currentIssue) renderIssue(currentIssue);
    renderTimeline(currentTimeline);
    configureRoleActions();
    renderRelatedClaims();
  }

  async function loadData() {
    if (!issueId) {
      loadError = { i18nKey: "details.missingIssue" };
      renderAll();
      return;
    }
    try {
      const issue = await window.JonoshorApi.request("/api/issues/" + encodeURIComponent(issueId));
      const timeline = await window.JonoshorApi.request("/api/issues/" + encodeURIComponent(issueId) + "/timeline");
      const claims = await window.JonoshorApi.request("/api/claims?issueId=" + encodeURIComponent(issueId) + "&page=0&size=20");
      currentIssue = issue;
      currentTimeline = timeline;
      relatedClaims = claims.content || [];
      loadError = null;
      // The issue remains readable if optional district labels are temporarily unavailable.
      await ui.loadDistricts().catch(function () { return null; });
    } catch (error) { loadError = error; }
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("timeline-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      if (!ui.validateLocalizedForm(form)) return;
      const body = {
        title: document.getElementById("timeline-title").value.trim(),
        details: document.getElementById("timeline-details").value.trim(),
        sourceLink: document.getElementById("timeline-source").value.trim() || null
      };
      try {
        await window.JonoshorApi.request("/api/issues/" + encodeURIComponent(issueId) + "/timeline", { method: "POST", body: body });
        form.reset();
        timelineAlert = { key: "details.timelineAdded" };
        await loadData();
      } catch (error) { timelineAlert = { error: error }; renderAlerts(); }
    });
    document.getElementById("status-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      if (!ui.validateLocalizedForm(form)) return;
      const body = { status: document.getElementById("next-status").value, note: document.getElementById("status-note").value.trim() };
      try {
        await window.JonoshorApi.request("/api/admin/issues/" + encodeURIComponent(issueId) + "/status", { method: "PUT", body: body });
        statusAlert = { key: "details.statusUpdated" };
        await loadData();
      } catch (error) { statusAlert = { error: error }; renderAlerts(); }
    });
    document.addEventListener("langchange", renderAll);
    loadData();
  });
}());
