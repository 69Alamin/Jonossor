import { useT } from "../../hooks/useTranslation";
import { Brand } from "./Brand";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";

export function AuthLayout({ children }) {
  const { t } = useT();
  return (
    <div className="auth-shell">
      <header className="auth-header">
        <Brand />
        <div className="d-flex gap-3 align-items-center">
          <Link to="/" className="back-link">
            <ArrowLeft size={19} />
            {t("ui.backHome")}
          </Link>
          <LanguageToggle />
        </div>
      </header>
      <main className="auth-main">{children}</main>
    </div>
  );
}
