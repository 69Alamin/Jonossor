import { useAuth } from "../../context/AuthContext";
import { useT } from "../../hooks/useTranslation";
import { useLocation, Navigate } from "react-router-dom";
import { LoadingState } from "../common/LoadingState";
import { PublicLayout } from "../layout/PublicLayout";
import { AlertMessage } from "../common/AlertMessage";

export function ProtectedRoute({ children, admin = false }) {
  const { user, checking } = useAuth(),
    { t } = useT(),
    location = useLocation();
  if (checking)
    return (
      <div className="p-5">
        <LoadingState />
      </div>
    );
  if (!user)
    return (
      <Navigate
        replace
        to={
          "/login?returnTo=" +
          encodeURIComponent(location.pathname + location.search)
        }
      />
    );
  if (admin && user.role !== "ADMIN")
    return (
      <PublicLayout>
        <AlertMessage>{t("msg.forbidden")}</AlertMessage>
      </PublicLayout>
    );
  return <>{children}</>;
}
