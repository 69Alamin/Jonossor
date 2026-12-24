import { useT } from "../../hooks/useTranslation";
import { Spinner } from "react-bootstrap";

export function LoadingState() {
  const { t } = useT();
  return (
    <div className="state" role="status">
      <Spinner size="sm" />
      {t("ui.loading")}
    </div>
  );
}
