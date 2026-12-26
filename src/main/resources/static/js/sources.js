(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let sources = [];
  let error = null;
  let notice = null;
  function render() {
    ui.showAlert("sources-alert", error ? ui.errorText(error) : (notice ? t(notice) : ""), error ? "danger" : "success");
    const list = document.getElementById("source-list"); list.replaceChildren();
    if (!sources.length && !error) list.append(ui.element("div", "col-12 empty-state p-4", t("sources.empty")));
    sources.forEach(function (source) {
      const col = ui.element("div", "col-12 col-md-6 col-xl-4"); const card = ui.element("article", "card surface-card h-100"); const body = ui.element("div", "card-body p-4");
      body.append(ui.element("h2", "h5", source.name), ui.element("div", "small text-secondary mb-2", t("sourceType." + source.type)),
        ui.element("p", "fw-semibold", t("sources.score", { n: ui.formatNumber(source.reliabilityScore) })));
      const href = ui.safeHttpUrl(source.url); if (href) { const link = ui.element("a", "link-break", t("sources.url")); link.href = href; link.target = "_blank"; link.rel = "noopener noreferrer"; body.append(link); }
      card.append(body); col.append(card); list.append(col);
    });
  }
  async function load() {
    try { sources = await window.JonoshorApi.request("/api/sources"); error = null; }
    catch (requestError) { error = requestError; sources = []; }
    render();
  }
  document.addEventListener("DOMContentLoaded", function () {
    const auth = window.JonoshorApi.getAuth();
    if (auth && (auth.role === "VERIFIER" || auth.role === "ADMIN")) document.getElementById("source-form-section").classList.remove("d-none");
    document.addEventListener("langchange", render);
    document.getElementById("source-form").addEventListener("submit", async function (event) {
      event.preventDefault(); const form = event.currentTarget; if (!ui.validateLocalizedForm(form)) return;
      try {
        await window.JonoshorApi.request("/api/sources", { method: "POST", body: { name: document.getElementById("source-name").value.trim(), url: document.getElementById("source-url").value.trim(), type: document.getElementById("source-type").value } });
        form.reset(); notice = "sources.added"; error = null; await load(); render();
      } catch (requestError) { error = requestError; notice = null; render(); }
    });
    load();
  });
}());
