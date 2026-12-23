(function () {
  "use strict";
  const ui = window.JonoshorUi;
  let authError = null;

  function renderError() {
    ui.showAlert("auth-alert", authError ? ui.errorText(authError) : "", "danger");
  }

  function destination() {
    const requested = new URLSearchParams(window.location.search).get("returnTo");
    if (!requested) return "index.html";
    try {
      const target = new URL(requested, window.location.origin);
      if (target.origin !== window.location.origin) return "index.html";
      return target.pathname + target.search + target.hash;
    } catch (error) { return "index.html"; }
  }

  document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("register-form");
    const loginForm = document.getElementById("login-form");
    const form = registerForm || loginForm;
    if (!form) return;
    document.addEventListener("langchange", renderError);
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (!ui.validateLocalizedForm(form)) return;
      authError = null;
      renderError();
      const isRegister = Boolean(registerForm);
      const payload = isRegister
        ? { name: form.elements.name.value.trim(), email: form.elements.email.value.trim(), password: form.elements.password.value }
        : { email: form.elements.email.value.trim(), password: form.elements.password.value };
      try {
        const response = await window.JonoshorApi.request(isRegister ? "/api/auth/register" : "/api/auth/login", {
          method: "POST", body: payload
        });
        window.JonoshorApi.saveAuth(response);
        window.location.assign(destination());
      } catch (error) {
        authError = error;
        renderError();
      }
    });
  });
}());
