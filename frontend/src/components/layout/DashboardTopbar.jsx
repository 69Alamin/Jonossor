import { useAuth } from "../../context/AuthContext";
import { useT } from "../../hooks/useTranslation";
import { Menu, UserRound } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";
export function DashboardTopbar({ onMenuToggle }) {
  const { user } = useAuth(),
    { t } = useT();
  return (
    <header className="topbar">
      <button
        className="icon-btn mobile-toggle"
        onClick={() => onMenuToggle()}
        aria-label={t("nav.menu")}
      >
        <Menu />
      </button>
      <div className="topbar-right">
        <LanguageToggle />
        <span className="avatar">
          <UserRound size={20} />
        </span>
        <span className="identity">
          <strong>{user?.name}</strong>
          <small>{user && t("ui.role_" + user.role)}</small>
        </span>
      </div>
    </header>
  );
}
