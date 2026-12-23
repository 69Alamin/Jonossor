(function () {
  "use strict";
  const STORAGE_KEY = "jonoshor.auth";

  function getAuth() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); }
    catch (error) { localStorage.removeItem(STORAGE_KEY); return null; }
  }

  function saveAuth(auth) { localStorage.setItem(STORAGE_KEY, JSON.stringify(auth)); }
  function clearAuth() { localStorage.removeItem(STORAGE_KEY); }

  async function apiRequest(path, options) {
    const config = Object.assign({ method: "GET", headers: {} }, options || {});
    const auth = getAuth();
    if (auth && auth.token) config.headers.Authorization = "Bearer " + auth.token;
    if (config.body && typeof config.body !== "string" && !(config.body instanceof FormData)) {
      config.headers["Content-Type"] = "application/json";
      config.body = JSON.stringify(config.body);
    }
    let response;
    try {
      response = await fetch(path, config);
    } catch (error) {
      const networkError = new Error(t("msg.networkError"));
      networkError.i18nKey = "msg.networkError";
      throw networkError;
    }
    if (response.status === 401) {
      clearAuth();
      const page = window.location.pathname.split("/").pop();
      if (page !== "login.html" && page !== "register.html") {
        const next = encodeURIComponent(window.location.pathname + window.location.search);
        window.location.assign("login.html?returnTo=" + next);
      }
    }
    if (response.status === 204) return null;
    let payload = null;
    try { payload = await response.json(); } catch (error) { payload = null; }
    if (!response.ok) {
      const i18nKey = errorKey(response.status, path, payload);
      const message = i18nKey ? t(i18nKey) : (payload && payload.message ? payload.message : t("msg.requestFailed"));
      const apiError = new Error(message);
      apiError.status = response.status;
      apiError.payload = payload;
      apiError.i18nKey = i18nKey;
      throw apiError;
    }
    return payload;
  }

  function errorKey(status, path, payload) {
    if (status === 401) return path.indexOf("/api/auth/login") >= 0 ? "msg.loginFailed" : "msg.unauthorized";
    if (status === 403) return "msg.forbidden";
    if (status === 404) return "msg.notFound";
    if (status === 409) return "msg.conflict";
    if (status === 429) return "msg.tooMany";
    if (status === 400) return payload && payload.fieldErrors ? "msg.validationFailed" : "msg.badRequest";
    if (status >= 500) return "msg.serverError";
    return null;
  }

  window.JonoshorApi = { getAuth, saveAuth, clearAuth, request: apiRequest };
}());
