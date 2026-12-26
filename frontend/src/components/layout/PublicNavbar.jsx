import { useT } from "../../hooks/useTranslation";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";
import { Brand } from "./Brand";
import { X, Menu } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { LanguageToggle } from "./LanguageToggle";

export function PublicNavbar() {
  const { t } = useT(),
    { user, setUser } = useAuth();
  const [open, setOpen] = useState(false);
  return (
    <header className="public-header">
      <div className="public-nav">
        <Brand />
        <button
          className="icon-btn mobile-toggle"
          aria-label={t("nav.menu")}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={"public-links " + (open ? "open" : "")}
          onClick={() => setOpen(false)}
        >
          <NavLink end to="/">
            {t("ui.home")}
          </NavLink>
          <Link to="/?explore=1">{t("ui.explore")}</Link>
          <div className="nav-actions">
            {user ? (
              <>
                <Link to="/my-issues">{t("nav.myIssues")}</Link>
                <Link className="btn btn-primary" to="/issues/new">
                  {t("ui.report")}
                </Link>
                {user.role === "ADMIN" && (
                  <Link to="/admin">{t("nav.admin")}</Link>
                )}
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setUser(null)}
                >
                  {t("ui.signOut")}
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-outline-secondary" to="/login">
                  {t("ui.loginTitle")}
                </Link>
                <Link className="btn btn-primary" to="/register">
                  {t("ui.registerTitle")}
                </Link>
              </>
            )}
            <LanguageToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
