import { ArrowLeft, ArrowRight } from "lucide-react";
import { useT } from "../../hooks/useTranslation";
export function Pagination({ page, totalPages, onPageChange }) {
  const { t, num } = useT();
  if (totalPages <= 1) return null;
  return (
    <div className="pagination-row">
      <button
        className="btn btn-outline-secondary"
        disabled={page === 0}
        onClick={() => onPageChange(page - 1)}
      >
        <ArrowLeft size={17} /> {t("home.previousPage")}
      </button>
      <span>{t("ui.page", { n: num(page + 1), total: num(totalPages) })}</span>
      <button
        className="btn btn-outline-secondary"
        disabled={page + 1 >= totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        {t("home.nextPage")} <ArrowRight size={17} />
      </button>
    </div>
  );
}
