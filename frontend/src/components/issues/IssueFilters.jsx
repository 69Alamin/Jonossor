import { Search } from "lucide-react";
import { useT } from "../../hooks/useTranslation";
import { useIssueTypes } from "../../hooks/useMetadata";
import { types, statuses } from "../../constants/issues";
import { Field } from "../forms/Field";
import { DistrictSelect } from "./DistrictSelect";
export function IssueFilters({ draft, setDraft, apply }) {
  const { t } = useT();
  const typeData = useIssueTypes();
  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        apply();
      }}
    >
      <div className="search-row">
        <div className="search-box">
          <Search size={23} />
          <input
            className="form-control"
            aria-label={t("home.keyword")}
            placeholder={t("ui.search")}
            value={draft.keyword}
            onChange={(e) => setDraft({ ...draft, keyword: e.target.value })}
          />
        </div>
        <button className="btn btn-primary search-button">
          {t("btn.search")}
        </button>
      </div>
      <div className="chips">
        {["", ...(typeData.data?.map((x) => x.value) || types)].map((v) => (
          <button
            key={v}
            type="button"
            className={
              "btn " +
              (draft.type === v ? "btn-primary" : "btn-outline-secondary")
            }
            aria-pressed={draft.type === v}
            onClick={() => {
              const f = { ...draft, type: v };
              setDraft(f);
              apply(f);
            }}
          >
            {v ? t("type." + v) : t("ui.allIssues")}
          </button>
        ))}
      </div>
      <div className="filter-row">
        <Field label={t("home.district")}>
          <DistrictSelect
            all
            value={draft.district}
            onChange={(v) => setDraft({ ...draft, district: v })}
          />
        </Field>
        <Field label={t("filter.status")}>
          <select
            className="form-select"
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value })}
          >
            <option value="">{t("filter.allStatuses")}</option>
            {statuses.slice(2).map((s) => (
              <option key={s} value={s}>
                {t("status." + s)}
              </option>
            ))}
          </select>
        </Field>
        <Field label={t("filter.sort")}>
          <select
            className="form-select"
            value={draft.sort}
            onChange={(e) => setDraft({ ...draft, sort: e.target.value })}
          >
            {["newest", "oldest", "longestUnresolved"].map((s) => (
              <option value={s} key={s}>
                {t("filter." + s)}
              </option>
            ))}
          </select>
        </Field>
        <button
          className="btn btn-outline-secondary clear"
          type="button"
          onClick={() => {
            const f = {
              keyword: "",
              district: "",
              status: "",
              type: "",
              sort: "newest",
            };
            setDraft(f);
            apply(f);
          }}
        >
          {t("btn.clear")}
        </button>
      </div>
    </form>
  );
}
