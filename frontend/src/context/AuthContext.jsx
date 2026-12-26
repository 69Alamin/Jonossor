import { createContext, useContext, useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { api } from "../services/api";
import { getSession, setSession, setExpiryHandler } from "../services/session";
const Auth = createContext({ user: null, checking: false, setUser: () => {} });
export function AuthProvider({ children }) {
  const [user, setState] = useState(getSession()),
    [checking, setChecking] = useState(!!getSession());
  const qc = useQueryClient();
  function setUser(s) {
    setSession(s);
    setState(s);
    if (s) localStorage.setItem("jonoshor.auth", JSON.stringify(s));
    else localStorage.removeItem("jonoshor.auth");
    qc.clear();
    setChecking(false);
  }
  useEffect(() => {
    setExpiryHandler(() => setUser(null));
    let active = true;
    const token = getSession()?.token;
    if (token)
      api("/api/auth/me")
        .then((u) => {
          if (active && getSession()?.token === token) {
            setSession({ ...u, token });
            setState(getSession());
            localStorage.setItem("jonoshor.auth", JSON.stringify(getSession()));
          }
        })
        .catch(() => {
          if (active && getSession()?.token === token) setUser(null);
        })
        .finally(() => {
          if (active) setChecking(false);
        });
    return () => {
      active = false;
    };
  }, []);
  return (
    <Auth.Provider value={{ user, checking, setUser }}>
      {children}
    </Auth.Provider>
  );
}
export const useAuth = () => useContext(Auth);
