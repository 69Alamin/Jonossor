import { read } from "../utils/storage";
let session = null;
try {
  const raw = JSON.parse(read("jonoshor.auth") || "null");
  if (raw?.token && raw?.role) session = raw;
} catch {}
let expire = () => {};
export const getSession = () => session;
export const setSession = (value) => {
  session = value;
};
export const setExpiryHandler = (handler) => {
  expire = handler;
};
export const expireSession = () => expire();
