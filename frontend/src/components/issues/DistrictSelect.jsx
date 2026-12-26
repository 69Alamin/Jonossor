import { useT } from "../../hooks/useTranslation";
import { useDistricts } from "../../hooks/useMetadata";
import { ErrorNotice } from "../common/ErrorNotice";

export function DistrictSelect({ value, onChange, all = false }) {
  const { t, lang } = useT(),
    q = useDistricts();
  return (
    <>
      <select
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={!all}
        disabled={q.isLoading || q.isError}
      >
        <option value="">
          {t(all ? "home.allDistricts" : "submit.districtPlaceholder")}
        </option>
        {q.data?.map((d) => (
          <option key={d.value} value={d.value}>
            {lang === "bn" ? d.bn : d.en}
          </option>
        ))}
      </select>
      {q.isError && <ErrorNotice error={q.error} retry={() => q.refetch()} />}
    </>
  );
}
