import { useT } from "../hooks/useTranslation";
import { PublicLayout } from "../components/layout/PublicLayout";
import { EmptyState } from "../components/common/EmptyState";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  const { t } = useT();
  return (
    <PublicLayout>
      <EmptyState>
        {t("ui.notFound")} <Link to="/">{t("ui.backHome")}</Link>
      </EmptyState>
    </PublicLayout>
  );
}
