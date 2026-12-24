import { useT } from "../../hooks/useTranslation";

export function StatusBadge({ status }) {
  const { t } = useT();
  return (
    <span className={"status-badge status-" + status}>
      {t("status." + status)}
    </span>
  );
}
