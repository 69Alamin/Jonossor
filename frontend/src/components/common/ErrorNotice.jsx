import { useT } from "../../hooks/useTranslation";
import { AlertMessage } from "./AlertMessage";
import { ApiError } from "../../services/api";

export function ErrorNotice({ error, retry }) {
  const { t } = useT();
  if (!error) return null;
  return (
    <AlertMessage>
      {t(error instanceof ApiError ? error.key : "msg.requestFailed")}
      {error instanceof ApiError && error.fieldErrors && (
        <ul className="mb-0">
          {Object.entries(error.fieldErrors).map(([key, value]) => (
            <li key={key}>
              {key}: {value}
            </li>
          ))}
        </ul>
      )}
      {retry && (
        <button className="btn btn-sm btn-outline-danger ms-2" onClick={retry}>
          {t("ui.retry")}
        </button>
      )}
    </AlertMessage>
  );
}
