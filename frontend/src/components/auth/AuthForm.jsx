import { useT } from "../../hooks/useTranslation";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, useSearchParams, Navigate, Link } from "react-router-dom";
import { useState } from "react";
import { AuthLayout } from "../layout/AuthLayout";
import { LoadingState } from "../common/LoadingState";
import { formData } from "../../utils/formData";
import { ApiError, api } from "../../services/api";
import { SurfaceCard } from "../common/SurfaceCard";
import { ErrorNotice } from "../common/ErrorNotice";
import { Field } from "../forms/Field";
import { PasswordField } from "../forms/PasswordField";
import { BusyButton } from "../forms/BusyButton";

export default function AuthForm({ register = false }) {
  const { t } = useT(),
    { user, setUser, checking } = useAuth(),
    nav = useNavigate(),
    [params] = useSearchParams();
  const [err, setErr] = useState();
  const [busy, setBusy] = useState(false);
  const back = params.get("returnTo");
  const safeBack =
    back &&
    /^\/(my-issues|dashboard|admin|issues\/new|issues\/\d+)(?:\?[^#]*)?$/.test(
      back,
    )
      ? back
      : null;
  const destination = (s) =>
    safeBack || (s.role === "ADMIN" ? "/admin" : "/my-issues");
  if (checking)
    return (
      <AuthLayout>
        <LoadingState />
      </AuthLayout>
    );
  if (user) return <Navigate replace to={destination(user)} />;
  async function submit(e) {
    e.preventDefault();
    const v = formData(e);
    const raw = new FormData(e.currentTarget);
    v.password = String(raw.get("password") || "");
    v.confirm = String(raw.get("confirm") || "");
    if (register && v.password !== v.confirm) {
      setErr(new ApiError("ui.passwordMismatch"));
      return;
    }
    setErr(null);
    setBusy(true);
    try {
      const auth = await api("/api/auth/" + (register ? "register" : "login"), {
        method: "POST",
        body: {
          email: v.email,
          password: v.password,
          ...(register ? { name: v.name } : {}),
        },
      });
      setUser(auth);
      nav(destination(auth), { replace: true });
    } catch (e) {
      setErr(e);
    } finally {
      setBusy(false);
    }
  }
  return (
    <AuthLayout>
      <SurfaceCard className="auth-card">
        <h1>{t(register ? "ui.registerTitle" : "ui.loginTitle")}</h1>
        <p className="muted auth-intro">
          {t(register ? "ui.registerIntro" : "ui.loginIntro")}
        </p>
        <ErrorNotice error={err} />
        <form onSubmit={submit}>
          {register && (
            <Field label={t("auth.name")}>
              <input
                name="name"
                className="form-control"
                required
                maxLength={120}
                autoComplete="name"
              />
            </Field>
          )}
          <Field label={t("auth.email")}>
            <input
              name="email"
              type="email"
              className="form-control"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="you@example.com"
            />
          </Field>
          <Field
            label={t("auth.password")}
            help={register ? t("auth.passwordHint") : undefined}
          >
            <PasswordField name="password" minLength={register ? 8 : 1} />
          </Field>
          {register && (
            <Field label={t("ui.confirmPassword")}>
              <PasswordField name="confirm" />
            </Field>
          )}
          <div className="d-grid mt-3">
            <BusyButton busy={busy}>
              {t(register ? "ui.registerTitle" : "ui.loginTitle")}
            </BusyButton>
          </div>
        </form>
        <div className="auth-bottom">
          {t(register ? "auth.alreadyRegistered" : "auth.newHere")}{" "}
          <Link to={register ? "/login" : "/register"}>
            {t(register ? "ui.loginTitle" : "ui.registerTitle")}
          </Link>
        </div>
      </SurfaceCard>
    </AuthLayout>
  );
}
