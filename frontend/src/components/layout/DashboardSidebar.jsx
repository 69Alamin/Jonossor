import { useAuth } from "../../context/AuthContext";
import { useT } from "../../hooks/useTranslation";
import { useNavigate, NavLink, Link } from "react-router-dom";
import { Brand } from "./Brand";
import {
  Home,
  FileText,
  Search,
  UserRound,
  PlusCircle,
  ShieldCheck,
  LogOut,
} from "lucide-react";
export function DashboardSidebar({ admin, open, onClose }) {
  const { user, setUser } = useAuth(),
    { t } = useT(),
    navigate = useNavigate();
  return (
    <aside className={"sidebar " + (open ? "open" : "")}>
      <Brand />
      <nav onClick={() => onClose()}>
        {admin ? (
          <>
            <NavLink end to="/admin">
              <Home />
              {t("ui.adminOverview")}
            </NavLink>
            <Link to="/admin?section=pending">
              <FileText />
              {t("admin.pending")}
            </Link>
            <Link to="/">
              <Search />
              {t("ui.explore")}
            </Link>
            <Link to="/my-issues">
              <UserRound />
              {t("ui.reports")}
            </Link>
          </>
        ) : (
          <>
            <NavLink end to="/my-issues">
              <Home />
              {t("ui.overview")}
            </NavLink>
            <Link to="/">
              <Search />
              {t("ui.explore")}
            </Link>
            <NavLink to="/issues/new">
              <PlusCircle />
              {t("ui.report")}
            </NavLink>
            {user?.role === "ADMIN" && (
              <Link to="/admin">
                <ShieldCheck />
                {t("nav.admin")}
              </Link>
            )}
          </>
        )}
      </nav>
      <button
        className="side-logout"
        onClick={() => {
          setUser(null);
          navigate("/", { replace: true });
        }}
      >
        <LogOut />
        {t("ui.signOut")}
      </button>
    </aside>
  );
}
