(function () {
  "use strict";
  let districtOptions = null;
  let districtPromise = null;
  let issueTypes = null;
  let issueTypesPromise = null;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function addNavLink(list, href, key, className) {
    const item = element("li", "nav-item");
    const link = element("a", "nav-link" + (className ? " " + className : ""), t(key));
    link.href = href;
    list.append(item);
    item.append(link);
  }

  function addLanguageButton(list) {
    const item = element("li", "nav-item ms-lg-2");
    const button = element("button", "btn btn-sm btn-outline-light", t("nav.languageButton"));
    button.type = "button";
    button.setAttribute("aria-label", t("nav.switchLanguage"));
    button.addEventListener("click", window.toggleLang);
    item.append(button);
    list.append(item);
  }

  function renderNav() {
    const nav = document.getElementById("app-nav");
    if (!nav) return;
    const auth = window.JonoshorApi.getAuth();
    const container = element("div", "container");
    const brand = element("a", "navbar-brand d-flex align-items-center");
    brand.href = "index.html";
    const logo = element("img", "brand-logo");
    logo.src = "/images/jonoshor-icon.svg";
    logo.alt = "";
    brand.append(logo, document.createTextNode(t("nav.brand")));
    container.append(brand);

    const toggle = element("button", "navbar-toggler");
    toggle.type = "button";
    toggle.setAttribute("data-bs-toggle", "collapse");
    toggle.setAttribute("data-bs-target", "#main-nav-links");
    toggle.setAttribute("aria-controls", "main-nav-links");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", t("nav.menu"));
    toggle.append(element("span", "navbar-toggler-icon"));
    container.append(toggle);

    const collapse = element("div", "collapse navbar-collapse");
    collapse.id = "main-nav-links";
    const links = element("ul", "navbar-nav ms-auto align-items-lg-center gap-lg-2");
    addNavLink(links, "index.html", "nav.home");
    addNavLink(links, "claims.html", "nav.claims");
    addNavLink(links, "sources.html", "nav.sources");
    if (auth && auth.token) {
      links.append(element("li", "nav-item nav-link text-white-50", auth.name || auth.email));
      addNavLink(links, "my-issues.html", "nav.myIssues");
      addNavLink(links, "submit-issue.html", "nav.submit", "nav-submit");
      if (auth.role === "CITIZEN") addNavLink(links, "submit-claim.html", "nav.submitClaim", "nav-submit");
      if (auth.role === "VERIFIER" || auth.role === "ADMIN") addNavLink(links, "verifier.html", "nav.verifier");
      if (auth.role === "ADMIN") addNavLink(links, "admin.html", "nav.admin");
      const logoutItem = element("li", "nav-item");
      const logout = element("button", "btn btn-sm btn-outline-light ms-lg-2", t("nav.logout"));
      logout.type = "button";
      logout.addEventListener("click", function () {
        window.JonoshorApi.clearAuth();
        window.location.assign("index.html");
      });
      logoutItem.append(logout);
      links.append(logoutItem);
    } else {
      addNavLink(links, "login.html", "nav.login");
      addNavLink(links, "register.html", "nav.register", "btn btn-sm btn-light ms-lg-2 text-dark");
    }
    addLanguageButton(links);
    collapse.append(links);
    container.append(collapse);
    nav.replaceChildren(container);
  }

  function showAlert(target, message, type) {
    const node = typeof target === "string" ? document.getElementById(target) : target;
    if (!node) return;
    node.replaceChildren();
    if (!message) return;
    const alert = element("div", "alert alert-" + (type || "info") + " mb-0", message);
    alert.setAttribute("role", "alert");
    node.append(alert);
  }

  function statusBadge(status) {
    const classes = {
      PENDING_APPROVAL: "status-pending", REJECTED: "status-rejected", REPORTED: "status-reported",
      UNDER_INVESTIGATION: "status-investigation", IN_COURT: "status-court", RESOLVED: "status-resolved", STALLED: "status-stalled"
    };
    return element("span", "status-badge " + (classes[status] || "status-reported"), t("status." + status));
  }

  function typeLabel(type) { return t("type." + type); }
  function statusLabel(status) { return t("status." + status); }
  function formatDate(value) { return window.fmtDate(value); }
  function formatNumber(value) { return window.fmtNumber(value); }
  function errorText(error) { return error && error.i18nKey ? t(error.i18nKey) : (error && error.message ? error.message : t("msg.requestFailed")); }

  function safeHttpUrl(value) {
    if (!value) return null;
    try {
      const parsed = new URL(value, window.location.href);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
    } catch (error) { return null; }
  }

  async function loadDistricts() {
    if (districtOptions) return districtOptions;
    if (!districtPromise) {
      districtPromise = window.JonoshorApi.request("/api/meta/districts").then(function (data) {
        districtOptions = data;
        return data;
      });
    }
    return districtPromise;
  }

  async function loadIssueTypes() {
    if (issueTypes) return issueTypes;
    if (!issueTypesPromise) {
      issueTypesPromise = window.JonoshorApi.request("/api/meta/issue-types").then(function (data) {
        issueTypes = data;
        return data;
      });
    }
    return issueTypesPromise;
  }

  function districtLabel(value) {
    const record = districtOptions && districtOptions.find(function (district) { return district.value === value || district.bn === value; });
    if (!record) return value || "—";
    return window.I18N && document.documentElement.lang === "en" ? record.en : record.bn;
  }

  async function fillDistrictSelect(select, placeholderKey) {
    const values = await loadDistricts();
    const selected = select.value;
    const first = select.querySelector("option[value='']");
    const placeholder = first ? first.cloneNode(true) : element("option", "", t(placeholderKey));
    placeholder.value = "";
    placeholder.textContent = t(placeholderKey);
    select.replaceChildren(placeholder);
    values.forEach(function (district) {
      const option = element("option", "", districtLabel(district.value));
      option.value = district.value;
      option.dataset.districtValue = district.value;
      select.append(option);
    });
    select.value = selected;
  }

  async function fillIssueTypeSelect(select, placeholderKey) {
    const values = await loadIssueTypes();
    const selected = select.value;
    const first = select.querySelector("option[value='']");
    const placeholder = first ? first.cloneNode(true) : element("option", "", t(placeholderKey));
    placeholder.value = "";
    placeholder.textContent = t(placeholderKey);
    select.replaceChildren(placeholder);
    values.forEach(function (issueType) {
      const option = element("option", "", t("type." + issueType.value));
      option.value = issueType.value;
      option.dataset.typeCode = issueType.value;
      select.append(option);
    });
    select.value = selected;
  }

  function refreshDynamicSelects() {
    document.querySelectorAll("select[data-district-select]").forEach(function (select) {
      if (districtOptions) {
        const selected = select.value;
        select.querySelectorAll("option[data-district-value]").forEach(function (option) {
          option.textContent = districtLabel(option.dataset.districtValue);
        });
        select.value = selected;
      }
    });
    document.querySelectorAll("select[data-type-select]").forEach(function (select) {
      const selected = select.value;
      select.querySelectorAll("option[data-type-code]").forEach(function (option) {
        option.textContent = t("type." + option.dataset.typeCode);
      });
      select.value = selected;
    });
  }

  function validateLocalizedForm(form) {
    let valid = true;
    Array.from(form.elements).forEach(function (field) {
      if (!field.willValidate || typeof field.setCustomValidity !== "function") return;
      field.setCustomValidity("");
      const labelKey = field.labels && field.labels[0] ? field.labels[0].dataset.i18n : null;
      const label = labelKey ? t(labelKey) : (field.name || field.id || "field");
      let message = "";
      if (field.required && !String(field.value || "").trim()) message = t("validation.required", { label: label });
      else if (field.type === "email" && field.value) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(field.value)) message = t("validation.email");
      }
      if (!message && field.value && field.validity.tooShort) message = t("validation.minLength", { label: label, n: formatNumber(field.minLength) });
      if (!message && field.value && field.validity.tooLong) message = t("validation.maxLength", { label: label, n: formatNumber(field.maxLength) });
      if (!message && field.value && field.validity.rangeUnderflow) message = t("validation.min", { label: label, n: formatNumber(field.min) });
      if (!message && field.value && field.validity.rangeOverflow) message = t("validation.max", { label: label, n: formatNumber(field.max) });
      if (!message && field.value && (field.validity.typeMismatch || field.validity.badInput || field.validity.stepMismatch)) message = t("validation.invalid", { label: label });
      if (message) { field.setCustomValidity(message); valid = false; }
    });
    form.dataset.validationAttempted = "true";
    if (!valid) form.reportValidity();
    return valid;
  }

  document.addEventListener("DOMContentLoaded", renderNav);
  document.addEventListener("langchange", function () {
    renderNav();
    refreshDynamicSelects();
    document.querySelectorAll("form[data-validation-attempted='true']").forEach(validateLocalizedForm);
  });

  window.JonoshorUi = {
    element, showAlert, statusBadge, statusLabel, typeLabel, formatDate, formatNumber, errorText, safeHttpUrl,
    loadDistricts, loadIssueTypes, districtLabel, fillDistrictSelect, fillIssueTypeSelect,
    validateLocalizedForm, requireLogin, requireAdmin
  };

  function requireLogin() {
    if (!window.JonoshorApi.getAuth()) {
      const next = encodeURIComponent(window.location.pathname + window.location.search);
      window.location.assign("login.html?returnTo=" + next);
      return false;
    }
    return true;
  }

  function requireAdmin() {
    const auth = window.JonoshorApi.getAuth();
    if (!auth || !auth.token) {
      requireLogin();
      return false;
    }
    if (auth.role !== "ADMIN") {
      window.location.assign("index.html");
      return false;
    }
    return true;
  }
}());
