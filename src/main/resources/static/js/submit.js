(function () {
  "use strict";
  const ui = window.JonoshorUi;
  const categoryFields = {
    CORRUPTION: [
      { name: "estimatedAmountBdt", labelKey: "submit.amount", type: "number", min: "0", step: "0.01" },
      { name: "accusedOrganization", labelKey: "submit.organization", type: "text", max: "200" }
    ],
    CRIME: [
      { name: "crimeType", labelKey: "submit.crimeType", type: "text", max: "120" },
      { name: "policeCaseNumber", labelKey: "submit.policeCaseNumber", type: "text", max: "120" }
    ],
    FAKE_NEWS: [
      { name: "claimText", labelKey: "submit.claimText", type: "textarea" },
      { name: "spreadPlatform", labelKey: "submit.spreadPlatform", type: "text", max: "120" }
    ],
    PUBLIC_SERVICE: [
      { name: "affectedAuthority", labelKey: "submit.authority", type: "text", max: "200" },
      { name: "affectedPeopleCount", labelKey: "submit.affectedPeople", type: "number", min: "0", step: "1" }
    ]
  };
  let submitError = null;

  function renderAlert() {
    ui.showAlert("submit-alert", submitError ? ui.errorText(submitError) : "", "danger");
  }

  function renderTypeFields(type) {
    const container = document.getElementById("type-fields");
    const previousValues = new Map(Array.from(container.querySelectorAll("input, textarea"), function (input) { return [input.name, input.value]; }));
    container.replaceChildren();
    (categoryFields[type] || []).forEach(function (field) {
      const wrapper = ui.element("div", "col-12 col-md-6");
      const label = ui.element("label", "form-label", t(field.labelKey));
      label.htmlFor = "field-" + field.name;
      label.dataset.i18n = field.labelKey;
      const input = field.type === "textarea" ? ui.element("textarea", "form-control") : ui.element("input", "form-control");
      input.id = "field-" + field.name;
      input.name = field.name;
      if (field.type !== "textarea") input.type = field.type;
      if (field.min !== undefined) input.min = field.min;
      if (field.step !== undefined) input.step = field.step;
      if (field.max !== undefined) input.maxLength = Number(field.max);
      if (field.type === "textarea") input.rows = 3;
      if (previousValues.has(field.name)) input.value = previousValues.get(field.name);
      wrapper.append(label, input);
      container.append(wrapper);
    });
  }

  document.addEventListener("DOMContentLoaded", async function () {
    if (!ui.requireLogin()) return;
    const typeSelect = document.getElementById("type");
    const districtSelect = document.getElementById("district");
    document.addEventListener("langchange", function () {
      renderTypeFields(typeSelect.value);
      renderAlert();
    });
    try {
      await Promise.all([
        ui.fillIssueTypeSelect(typeSelect, "submit.typePlaceholder"),
        ui.fillDistrictSelect(districtSelect, "submit.districtPlaceholder")
      ]);
    } catch (error) {
      submitError = error;
      renderAlert();
    }
    typeSelect.dataset.typeSelect = "true";
    districtSelect.dataset.districtSelect = "true";
    typeSelect.addEventListener("change", function () { renderTypeFields(typeSelect.value); });
    document.getElementById("issue-form").addEventListener("submit", async function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      if (!ui.validateLocalizedForm(form)) return;
      const body = {
        type: typeSelect.value,
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        district: districtSelect.value,
        sourceLink: document.getElementById("sourceLink").value.trim() || null
      };
      (categoryFields[typeSelect.value] || []).forEach(function (field) {
        const input = document.getElementById("field-" + field.name);
        if (!input || !input.value.trim()) return;
        body[field.name] = field.type === "number" ? Number(input.value) : input.value.trim();
      });
      try {
        const issue = await window.JonoshorApi.request("/api/issues", { method: "POST", body: body });
        window.location.assign("issue-details.html?id=" + encodeURIComponent(issue.id));
      } catch (error) {
        submitError = error;
        renderAlert();
      }
    });
  });
}());
