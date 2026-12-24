import { useT } from "../../hooks/useTranslation";
import { Link } from "react-router-dom";

export function Brand() {
  const { t } = useT();
  return (
    <Link className="brand" to="/">
      <img src="/images/jonoshor-icon.svg" alt="" />
      <span>{t("ui.brand")}</span>
    </Link>
  );
}
