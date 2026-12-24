import { useT } from "../../hooks/useTranslation";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useIssueTypes, useDistricts } from "../../hooks/useMetadata";
import { api, ApiError } from "../../services/api";
import { formData } from "../../utils/formData";
import { safeUrl } from "../../utils/safeUrl";
import { fields } from "../../constants/issues";
import { SurfaceCard } from "../common/SurfaceCard";
import { ErrorNotice } from "../common/ErrorNotice";
import { Field } from "../forms/Field";
import { DistrictSelect } from "../issues/DistrictSelect";
import { BusyButton } from "../forms/BusyButton";

export function IssueForm() {
  const { t } = useT(),
    qc = useQueryClient(),
    nav = useNavigate();
  const [type, setType] = useState(""),
    [district, setDistrict] = useState(""),
    [err, setErr] = useState();
  const options = useIssueTypes(),
    districts = useDistricts();
  const m = useMutation({
    mutationFn: (body) => api("/api/issues", { method: "POST", body }),
    onSuccess: (i) => {
      qc.invalidateQueries({ queryKey: ["issues"] });
      nav("/issues/" + i.id);
    },
    onError: setErr,
  });
  function submit(e) {
    e.preventDefault();
    setErr(null);
    const v = formData(e);
    if (
      v.title.length < 10 ||
      v.description.length < 50 ||
      !district ||
      !type
    ) {
      setErr(new ApiError("ui.invalidValue"));
      return;
    }
    if (v.sourceLink && !safeUrl(v.sourceLink)) {
      setErr(new ApiError("ui.invalidLink"));
      return;
    }
    const body = {
      type,
      district,
      title: v.title,
      description: v.description,
      sourceLink: v.sourceLink || null,
    };
    for (const f of fields[type]) {
      if (v[f.key])
        body[f.key] = f.kind === "number" ? Number(v[f.key]) : v[f.key];
    }
    m.mutate(body);
  }
  return (
    <SurfaceCard>
      <ErrorNotice error={err} />
      <form onSubmit={submit}>
        <Field label={t("submit.titleLabel")} help={t("submit.titleHelp")}>
          <input
            className="form-control"
            name="title"
            required
            minLength={10}
            maxLength={200}
          />
        </Field>
        <div className="two-fields">
          <Field label={t("submit.type")}>
            <select
              className="form-select"
              value={type}
              onChange={(e) => setType(e.target.value)}
              required
              disabled={options.isLoading || options.isError}
            >
              <option value="">{t("submit.typePlaceholder")}</option>
              {options.data?.map((o) => (
                <option key={o.value} value={o.value}>
                  {t("type." + o.value)}
                </option>
              ))}
            </select>
            {options.isError && (
              <ErrorNotice
                error={options.error}
                retry={() => options.refetch()}
              />
            )}
          </Field>
          <Field label={t("submit.district")}>
            <DistrictSelect value={district} onChange={setDistrict} />
          </Field>
        </div>
        <Field
          label={t("submit.description")}
          help={t("submit.descriptionHelp")}
        >
          <textarea
            className="form-control"
            name="description"
            rows={5}
            minLength={50}
            required
          />
        </Field>
        <div className="two-fields" key={type}>
          {type &&
            fields[type].map((f) => (
              <Field key={f.key} label={t("submit." + f.label)}>
                {f.kind === "textarea" ? (
                  <textarea className="form-control" name={f.key} rows={3} />
                ) : (
                  <input
                    className="form-control"
                    name={f.key}
                    type={f.kind || "text"}
                    maxLength={f.max}
                    min={f.kind === "number" ? 0 : undefined}
                    step={f.step}
                  />
                )}
              </Field>
            ))}
        </div>
        <Field label={t("submit.source")}>
          <input
            name="sourceLink"
            className="form-control"
            type="url"
            maxLength={2048}
            placeholder="https://"
          />
        </Field>
        <div className="form-actions">
          <Link className="btn btn-outline-secondary" to="/my-issues">
            {t("ui.cancel")}
          </Link>
          <BusyButton
            busy={
              m.isPending ||
              options.isLoading ||
              options.isError ||
              districts.isLoading ||
              districts.isError
            }
          >
            {t("submit.submit")}
          </BusyButton>
        </div>
      </form>
    </SurfaceCard>
  );
}
