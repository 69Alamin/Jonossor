import { IssueDetailHeader } from "../components/issues/IssueDetailHeader";
import { Timeline } from "../components/issues/Timeline";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useT } from "../hooks/useTranslation";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import { api, ApiError } from "../services/api";
import { useState } from "react";
import { formData } from "../utils/formData";
import { safeUrl } from "../utils/safeUrl";
import { PublicLayout } from "../components/layout/PublicLayout";
import { ArrowLeft } from "lucide-react";
import { AlertMessage } from "../components/common/AlertMessage";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorNotice } from "../components/common/ErrorNotice";
import { SurfaceCard } from "../components/common/SurfaceCard";
import { SafeExternalLink } from "../components/common/SafeExternalLink";
import { fields, transitions } from "../constants/issues";
import { Field } from "../components/forms/Field";
import { BusyButton } from "../components/forms/BusyButton";

export default function IssueDetailsPage() {
  const { id } = useParams(),
    { user, checking } = useAuth(),
    { t, num } = useT(),
    qc = useQueryClient();
  const valid = !!id && /^\d+$/.test(id);
  const q = useQuery({
    queryKey: ["issues", "detail", id, user?.email],
    enabled: valid && !checking,
    queryFn: ({ signal }) =>
      api("/api/issues/" + id, { signal, guestRetry: true }),
  });
  const tl = useQuery({
    queryKey: ["timeline", id, user?.email],
    enabled: !!q.data,
    queryFn: ({ signal }) =>
      api("/api/issues/" + id + "/timeline", {
        signal,
        guestRetry: true,
      }),
  });
  const [msg, setMsg] = useState(""),
    [error, setError] = useState();
  const m = useMutation({
    mutationFn: ({ path, method, body }) => api(path, { method, body }),
    onSuccess: () => {
      setMsg("ui.success");
      qc.invalidateQueries();
    },
    onError: setError,
  });
  const i = q.data;
  const can =
    !!i?.publiclyVisible && ["ADMIN", "VERIFIER"].includes(user?.role || "");
  function add(e) {
    e.preventDefault();
    const form = e.currentTarget,
      v = formData(e);
    setError(null);
    setMsg("");
    if (v.sourceLink && !safeUrl(v.sourceLink)) {
      setError(new ApiError("ui.invalidLink"));
      return;
    }
    m.mutate(
      {
        path: "/api/issues/" + id + "/timeline",
        method: "POST",
        body: {
          title: v.title,
          details: v.details,
          sourceLink: v.sourceLink || null,
        },
      },
      { onSuccess: () => form.reset() },
    );
  }
  function status(e) {
    e.preventDefault();
    const v = formData(e);
    setError(null);
    setMsg("");
    m.mutate({
      path: "/api/admin/issues/" + id + "/status",
      method: "PUT",
      body: { status: v.status, note: v.note || null },
    });
  }
  return (
    <PublicLayout>
      <Link className="back-link mb-3" to="/">
        <ArrowLeft size={18} />
        {t("ui.explore")}
      </Link>
      {!valid ? (
        <AlertMessage>{t("details.missingIssue")}</AlertMessage>
      ) : q.isLoading || checking ? (
        <LoadingState />
      ) : q.isError ? (
        <ErrorNotice error={q.error} retry={() => q.refetch()} />
      ) : (
        i && (
          <>
            <IssueDetailHeader issue={i} />
            <div className="detail-grid">
              <Timeline query={tl} />
              <div className="detail-side">
                <SurfaceCard>
                  <h2>{t("ui.issueInfo")}</h2>
                  <div className="detail-line">
                    {t("details.severity", { n: num(i.severity) })}
                  </div>
                  {i.status !== "RESOLVED" && (
                    <div className="detail-line">
                      {t("details.unresolvedDays", {
                        n: num(i.daysUnresolved),
                      })}
                    </div>
                  )}
                  {(fields[i.type] || []).map((f) =>
                    i[f.key] != null && i[f.key] !== "" ? (
                      <div key={f.key} className="detail-line">
                        <small>{t("details." + f.detail)}</small>
                        <strong>
                          {typeof i[f.key] === "number"
                            ? num(i[f.key])
                            : String(i[f.key])}
                          {f.key === "estimatedAmountBdt"
                            ? " " + t("currency.bdt")
                            : ""}
                        </strong>
                      </div>
                    ) : null,
                  )}
                </SurfaceCard>
                <SurfaceCard>
                  <h2>{t("ui.sources")}</h2>
                  {safeUrl(i.sourceLink) ? (
                    <SafeExternalLink url={i.sourceLink}>
                      {t("details.mainSource")}
                    </SafeExternalLink>
                  ) : (
                    !tl.data?.some((e) => safeUrl(e.sourceLink)) && (
                      <p className="muted">{t("ui.noSources")}</p>
                    )
                  )}
                  {tl.data
                    ?.filter((e) => safeUrl(e.sourceLink))
                    .map((e) => (
                      <div className="detail-line" key={e.id}>
                        <SafeExternalLink url={e.sourceLink}>
                          {e.title}
                        </SafeExternalLink>
                      </div>
                    ))}
                </SurfaceCard>
              </div>
            </div>
            {can && (
              <div className="role-actions">
                <ErrorNotice error={error} />
                {msg && <AlertMessage success>{t(msg)}</AlertMessage>}
                <SurfaceCard>
                  <h2>{t("details.timelineFormTitle")}</h2>
                  <form onSubmit={add}>
                    <Field label={t("details.title")}>
                      <input
                        name="title"
                        className="form-control"
                        maxLength={200}
                        required
                      />
                    </Field>
                    <Field label={t("details.details")}>
                      <textarea
                        name="details"
                        className="form-control"
                        rows={4}
                        required
                      />
                    </Field>
                    <Field label={t("details.sourceOptional")}>
                      <input
                        name="sourceLink"
                        type="url"
                        className="form-control"
                      />
                    </Field>
                    <BusyButton busy={m.isPending}>
                      {t("details.addTimeline")}
                    </BusyButton>
                  </form>
                </SurfaceCard>
                {transitions[i.status]?.length && (
                  <SurfaceCard>
                    <h2>{t("details.statusTitle")}</h2>
                    <form onSubmit={status} key={i.status}>
                      <Field label={t("details.nextStatus")}>
                        <select name="status" className="form-select">
                          {transitions[i.status].map((s) => (
                            <option key={s} value={s}>
                              {t("status." + s)}
                            </option>
                          ))}
                        </select>
                      </Field>
                      <Field label={t("details.noteOptional")}>
                        <input
                          name="note"
                          className="form-control"
                          maxLength={1000}
                        />
                      </Field>
                      <BusyButton busy={m.isPending}>
                        {t("details.update")}
                      </BusyButton>
                    </form>
                  </SurfaceCard>
                )}
              </div>
            )}
          </>
        )
      )}
    </PublicLayout>
  );
}
