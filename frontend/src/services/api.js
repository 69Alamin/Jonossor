import { getSession, expireSession } from "./session";
export class ApiError extends Error {
  key;
  status;
  fieldErrors;
  constructor(key, status = 0, fieldErrors) {
    super(key);
    this.key = key;
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}
export async function api(path, options = {}) {
  const token = getSession()?.token;
  let r;
  try {
    r = await fetch(path, {
      method: options.method || "GET",
      signal: options.signal,
      headers: {
        ...(token ? { Authorization: "Bearer " + token } : {}),
        ...(options.body !== undefined
          ? { "Content-Type": "application/json" }
          : {}),
      },
      body:
        options.body === undefined ? undefined : JSON.stringify(options.body),
    });
  } catch (e) {
    if (options.signal?.aborted) throw e;
    throw new ApiError("msg.networkError");
  }
  if (
    r.status === 401 &&
    token &&
    token === getSession()?.token &&
    !path.startsWith("/api/auth/login") &&
    !path.startsWith("/api/auth/register")
  ) {
    expireSession();
    if (options.guestRetry) return api(path, { ...options, guestRetry: false });
  }
  if (r.status === 204) return undefined;
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const keys = {
      400: data?.fieldErrors ? "msg.validationFailed" : "msg.badRequest",
      401: path.endsWith("/login") ? "msg.loginFailed" : "msg.unauthorized",
      403: "msg.forbidden",
      404: "msg.notFound",
      409: "msg.conflict",
      429: "msg.tooMany",
    };
    throw new ApiError(
      keys[r.status] ||
        (r.status >= 500 ? "msg.serverError" : "msg.requestFailed"),
      r.status,
      data?.fieldErrors,
    );
  }
  if (data === null) throw new ApiError("msg.requestFailed");
  return data;
}
