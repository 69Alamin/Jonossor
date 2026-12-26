(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let view = "open";
  let pageData = null;
  let selectedClaim = null;
  let sources = [];
  let error = null;
  let notice = null;

  function claimBadge(status) {
    const classes = { UNVERIFIED: "claim-status-unverified", UNDER_REVIEW: "claim-status-review", VERIFIED_TRUE: "claim-status-true", FALSE: "claim-status-false", MISLEADING: "claim-status-misleading" };
    return ui.element("span", "status-badge " + (classes[status] || "claim-status-unverified"), t("claimStatus." + status));
  }
  function renderQueue() {
    const list = document.getElementById("verifier-claim-list"); list.replaceChildren();
    if (!pageData) return;
    if (!pageData.content.length) { list.append(ui.element("div", "col-12 empty-state p-4", t("verifier.empty"))); return; }
    const auth = window.JonoshorApi.getAuth();
    pageData.content.forEach(function (claim) {
      const col = ui.element("div", "col-12 col-xl-6"); const card = ui.element("article", "card surface-card h-100"); const body = ui.element("div", "card-body p-4");
      const top = ui.element("div", "d-flex flex-wrap align-items-center gap-2 mb-2"); top.append(claimBadge(claim.status));
      if (claim.assignedVerifierName) top.append(ui.element("span", "small text-secondary", t("verifier.assigned", { name: claim.assignedVerifierName })));
      const text = ui.element("p", "detail-description", claim.text);
      const actions = ui.element("div", "d-flex gap-2 flex-wrap");
      const canTake = auth.role === "ADMIN" || claim.status === "UNVERIFIED" || (claim.status === "UNDER_REVIEW" && (!claim.assignedVerifierName || claim.assignedVerifierName === auth.name));
      if (canTake) {
        const take = ui.element("button", "btn btn-sm btn-primary", t("verifier.take")); take.type = "button";
        take.addEventListener("click", async function () {
          try { await window.JonoshorApi.request("/api/verifier/claims/" + encodeURIComponent(claim.id) + "/take", { method: "PUT" }); await selectClaim(claim.id); await loadQueue(); }
          catch (requestError) { error = requestError; render(); }
        }); actions.append(take);
      } else if (view === "mine" && ["VERIFIED_TRUE", "FALSE", "MISLEADING"].includes(claim.status)) {
        const reopen = ui.element("button", "btn btn-sm btn-outline-warning", t("verifier.reopen")); reopen.type = "button";
        reopen.addEventListener("click", async function () {
          try { await window.JonoshorApi.request("/api/verifier/claims/" + encodeURIComponent(claim.id) + "/reopen", { method: "PUT" }); await selectClaim(claim.id); await loadQueue(); notice = "verifier.reopened"; render(); }
          catch (requestError) { error = requestError; render(); }
        }); actions.append(reopen);
      } else if (claim.status === "UNDER_REVIEW" && claim.assignedVerifierName === auth.name) {
        const open = ui.element("button", "btn btn-sm btn-outline-primary", t("verifier.reviewTitle")); open.type = "button";
        open.addEventListener("click", function () { selectClaim(claim.id); }); actions.append(open);
      }
      body.append(top, text, actions); card.append(body); col.append(card); list.append(col);
    });
  }
  function renderEvidence() {
    const list = document.getElementById("review-evidence"); list.replaceChildren();
    if (!selectedClaim) return;
    if (!selectedClaim.evidence.length) { list.append(ui.element("div", "col-12 empty-state p-3", t("claimDetails.noEvidence"))); return; }
    selectedClaim.evidence.forEach(function (item) {
      const col = ui.element("div", "col-12 col-lg-6"); const card = ui.element("article", "card h-100"); const body = ui.element("div", "card-body");
      body.append(ui.element("p", "detail-description", item.description), ui.element("span", item.approved ? "system-tag" : "badge text-bg-warning", t(item.approved ? "claimDetails.approved" : "claimDetails.pending")));
      if (item.fileUrl) {
        const link = ui.element("a", "d-block mt-2", t("verifier.file")); link.href = item.fileUrl; link.target = "_blank"; link.rel = "noopener noreferrer"; body.append(link);
      }
      if (item.url) {
        const href = ui.safeHttpUrl(item.url); if (href) { const link = ui.element("a", "d-block mt-2", t("verifier.link")); link.href = href; link.target = "_blank"; link.rel = "noopener noreferrer"; body.append(link); }
      }
      const actions = ui.element("div", "d-flex gap-2 mt-3");
      if (!item.approved) {
        const approve = ui.element("button", "btn btn-sm btn-success", t("verifier.approve")); approve.type = "button";
        approve.addEventListener("click", async function () { try { await window.JonoshorApi.request("/api/verifier/evidence/" + item.id + "/approve", { method: "PUT" }); await selectClaim(selectedClaim.id); } catch (requestError) { error = requestError; render(); } }); actions.append(approve);
      }
      const remove = ui.element("button", "btn btn-sm btn-outline-danger", t("verifier.delete")); remove.type = "button";
      remove.addEventListener("click", async function () { try { await window.JonoshorApi.request("/api/verifier/evidence/" + item.id, { method: "DELETE" }); await selectClaim(selectedClaim.id); } catch (requestError) { error = requestError; render(); } }); actions.append(remove);
      body.append(actions); card.append(body); col.append(card); list.append(col);
    });
  }
  function renderSources() {
    const list = document.getElementById("source-picker"); list.replaceChildren();
    sources.forEach(function (source) {
      const col = ui.element("div", "col-12 col-md-6"); const wrapper = ui.element("label", "form-check border rounded p-2 h-100");
      const input = ui.element("input", "form-check-input me-2"); input.type = "checkbox"; input.value = source.id; input.name = "sourceIds";
      const name = ui.element("span", "fw-semibold", source.name); const score = ui.element("span", "small text-secondary d-block mt-1", t("sources.score", { n: ui.formatNumber(source.reliabilityScore) }));
      wrapper.append(input, name, score); col.append(wrapper); list.append(col);
    });
  }
  function renderSelected() {
    const panel = document.getElementById("review-panel");
    if (!selectedClaim) { panel.classList.add("d-none"); return; }
    panel.classList.remove("d-none");
    const article = ui.element("article", "card surface-card detail-header"); const body = ui.element("div", "card-body p-4");
    body.append(claimBadge(selectedClaim.status), ui.element("h2", "h4 mt-3", selectedClaim.text));
    article.append(body); document.getElementById("review-claim").replaceChildren(article);
    const auth = window.JonoshorApi.getAuth();
    const isAssigned = selectedClaim.assignedVerifierName === auth.name || auth.role === "ADMIN";
    document.getElementById("release-claim").classList.toggle("d-none", !isAssigned || selectedClaim.status !== "UNDER_REVIEW");
    document.getElementById("reopen-claim").classList.toggle("d-none", !isAssigned || !["VERIFIED_TRUE", "FALSE", "MISLEADING"].includes(selectedClaim.status));
    document.getElementById("verdict-form").classList.toggle("d-none", !isAssigned || selectedClaim.status !== "UNDER_REVIEW");
    renderEvidence(); renderSources();
  }
  function render() {
    ui.showAlert("verifier-alert", error ? ui.errorText(error) : (notice ? t(notice) : ""), error ? "danger" : "success");
    renderQueue(); renderSelected();
  }
  async function loadQueue() {
    error = null;
    try { pageData = await window.JonoshorApi.request("/api/verifier/claims?view=" + view + "&page=0&size=50"); }
    catch (requestError) { error = requestError; pageData = null; }
    render();
  }
  async function selectClaim(id) {
    try { selectedClaim = await window.JonoshorApi.request("/api/claims/" + encodeURIComponent(id)); error = null; }
    catch (requestError) { error = requestError; selectedClaim = null; }
    render();
  }
  async function loadSources() {
    try { sources = await window.JonoshorApi.request("/api/sources"); }
    catch (requestError) { error = requestError; sources = []; }
  }
  function makeFormData(form) {
    const data = new FormData();
    data.append("description", form.querySelector("[id$='description']").value.trim());
    data.append("file", document.getElementById("evidence-file").files[0]);
    return data;
  }
  document.addEventListener("DOMContentLoaded", async function () {
    const auth = window.JonoshorApi.getAuth();
    if (!auth || !auth.token) { ui.requireLogin(); return; }
    if (auth.role !== "VERIFIER" && auth.role !== "ADMIN") { window.location.assign("index.html"); return; }
    document.addEventListener("langchange", render);
    await loadSources(); await loadQueue();
    document.getElementById("view-open").addEventListener("click", function () { view = "open"; selectedClaim = null; loadQueue(); });
    document.getElementById("view-mine").addEventListener("click", function () { view = "mine"; selectedClaim = null; loadQueue(); });
    document.getElementById("release-claim").addEventListener("click", async function () {
      if (!selectedClaim) return;
      try { await window.JonoshorApi.request("/api/verifier/claims/" + selectedClaim.id + "/release", { method: "PUT" }); selectedClaim = null; notice = "verifier.released"; await loadQueue(); render(); }
      catch (requestError) { error = requestError; render(); }
    });
    document.getElementById("reopen-claim").addEventListener("click", async function () {
      if (!selectedClaim) return;
      try { await window.JonoshorApi.request("/api/verifier/claims/" + selectedClaim.id + "/reopen", { method: "PUT" }); await selectClaim(selectedClaim.id); notice = "verifier.reopened"; await loadQueue(); render(); }
      catch (requestError) { error = requestError; render(); }
    });
    document.getElementById("evidence-file-form").addEventListener("submit", async function (event) {
      event.preventDefault(); const form = event.currentTarget; if (!selectedClaim || !ui.validateLocalizedForm(form)) return;
      const data = makeFormData(form);
      try { await window.JonoshorApi.request("/api/claims/" + selectedClaim.id + "/evidence/file", { method: "POST", body: data }); form.reset(); notice = "verifier.evidenceAdded"; await selectClaim(selectedClaim.id); render(); }
      catch (requestError) { error = requestError; render(); }
    });
    document.getElementById("evidence-link-form").addEventListener("submit", async function (event) {
      event.preventDefault(); const form = event.currentTarget; if (!selectedClaim || !ui.validateLocalizedForm(form)) return;
      try {
        await window.JonoshorApi.request("/api/claims/" + selectedClaim.id + "/evidence/link", { method: "POST", body: {
          description: document.getElementById("evidence-link-description").value.trim(), url: document.getElementById("evidence-link-url").value.trim(), archiveUrl: document.getElementById("evidence-archive-url").value.trim() || null
        } }); form.reset(); notice = "verifier.evidenceAdded"; await selectClaim(selectedClaim.id); render();
      } catch (requestError) { error = requestError; render(); }
    });
    document.getElementById("verdict-form").addEventListener("submit", async function (event) {
      event.preventDefault(); const form = event.currentTarget; if (!selectedClaim || !ui.validateLocalizedForm(form)) return;
      const sourceIds = Array.from(document.querySelectorAll("input[name='sourceIds']:checked")).map(function (input) { return Number(input.value); });
      try {
        await window.JonoshorApi.request("/api/verifier/claims/" + selectedClaim.id + "/verdict", { method: "POST", body: {
          verdict: document.getElementById("verdict").value, explanation: document.getElementById("verdict-explanation").value.trim(),
          level: document.getElementById("verification-level").value, sourceIds: sourceIds
        } });
        notice = "verifier.saved"; selectedClaim = null; await loadQueue(); render();
      } catch (requestError) { error = requestError; render(); }
    });
  });
}());
