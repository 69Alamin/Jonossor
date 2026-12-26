(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let notice = null;
  let error = null;
  function render() { ui.showAlert("submit-claim-alert", error ? ui.errorText(error) : (notice ? t(notice) : ""), error ? "danger" : "success"); }
  document.addEventListener("DOMContentLoaded", function () {
    const auth = window.JonoshorApi.getAuth();
    if (!auth || !auth.token) { ui.requireLogin(); return; }
    if (auth.role !== "CITIZEN") { window.location.assign("claims.html"); return; }
    document.addEventListener("langchange", render);
    const form = document.getElementById("submit-claim-form");
    form.addEventListener("submit", async function (event) {
      event.preventDefault(); if (!ui.validateLocalizedForm(form)) return;
      const issueValue = document.getElementById("claim-issue-id").value.trim();
      const body = { text: document.getElementById("claim-text").value.trim(), originalUrl: document.getElementById("claim-original-url").value.trim() || null, issueId: issueValue ? Number(issueValue) : null };
      try {
        const claim = await window.JonoshorApi.request("/api/claims", { method: "POST", body: body });
        form.reset(); error = null; notice = "submitClaim.success"; render();
        const link = ui.element("a", "d-inline-block mt-2", t("claims.details")); link.href = "claim-details.html?id=" + encodeURIComponent(claim.id);
        document.getElementById("submit-claim-alert").append(link);
      } catch (requestError) { error = requestError; notice = null; render(); }
    });
  });
}());
