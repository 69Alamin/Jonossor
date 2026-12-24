import { useT } from "../hooks/useTranslation";
import { useAuth } from "../context/AuthContext";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import { useSearchParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../services/api";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorNotice } from "../components/common/ErrorNotice";
import { StatCard } from "../components/common/StatCard";
import { statuses, types } from "../constants/issues";
import { CheckCircle2, Clock, FileText } from "lucide-react";
import { SurfaceCard } from "../components/common/SurfaceCard";
import { EmptyState } from "../components/common/EmptyState";
import { StatusBadge } from "../components/issues/StatusBadge";
import { RejectIssueDialog } from "../components/admin/RejectIssueDialog";

export default function AdminDashboardPage() {
  const { t, date } = useT(),
    { user } = useAuth(),
    qc = useQueryClient(),
    [params] = useSearchParams();
  const [reject, setReject] = useState(null);
  const [error, setError] = useState();
  const stats = useQuery({
    queryKey: ["admin", "stats", user?.email],
    queryFn: ({ signal }) => api("/api/admin/stats", { signal }),
  });
  const pending = useQuery({
    queryKey: ["admin", "pending", user?.email],
    queryFn: ({ signal }) => api("/api/admin/issues/pending", { signal }),
  });
  const m = useMutation({
    mutationFn: ({ issue, reason }) =>
      api("/api/admin/issues/" + issue.id + (reason ? "/reject" : "/approve"), {
        method: "PUT",
        body: reason ? { reason } : undefined,
      }),
    onSuccess: () => {
      setReject(null);
      qc.invalidateQueries();
    },
    onError: setError,
  });
  useEffect(() => {
    if (params.has("section"))
      document.getElementById("pending")?.scrollIntoView();
  }, [params.toString()]);
  return (
    <DashboardLayout admin>
      <div className="page-heading">
        <h1>{t("ui.adminOverview")}</h1>
      </div>
      {stats.isLoading ? (
        <LoadingState />
      ) : stats.isError ? (
        <ErrorNotice error={stats.error} retry={() => stats.refetch()} />
      ) : (
        stats.data && (
          <>
            <div className="stats-grid">
              <StatCard
                label={t("ui.published")}
                count={statuses
                  .slice(2)
                  .reduce((n, s) => n + (stats.data.countsByStatus[s] || 0), 0)}
                icon={<CheckCircle2 />}
              />
              <StatCard
                label={t("ui.pending")}
                count={stats.data.countsByStatus.PENDING_APPROVAL || 0}
                icon={<Clock />}
              />
              <StatCard
                label={t("status.RESOLVED")}
                count={stats.data.countsByStatus.RESOLVED || 0}
                icon={<FileText />}
              />
            </div>
          </>
        )
      )}
      <SurfaceCard className="list-panel">
        <div className="section-title" id="pending">
          <h2>{t("admin.pending")}</h2>
          <button
            className="btn btn-outline-secondary"
            onClick={() => {
              pending.refetch();
              stats.refetch();
            }}
          >
            {t("admin.refresh")}
          </button>
        </div>
        {!reject && <ErrorNotice error={error} />}{" "}
        {pending.isLoading ? (
          <LoadingState />
        ) : pending.isError ? (
          <ErrorNotice error={pending.error} retry={() => pending.refetch()} />
        ) : !pending.data?.length ? (
          <EmptyState>{t("admin.emptyPending")}</EmptyState>
        ) : (
          <div className="table-responsive">
            <table className="table review-table">
              <thead>
                <tr>
                  {["title", "type", "date", "status", "actions"].map((k) => (
                    <th key={k}>{t("ui." + k)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {pending.data.map((i) => (
                  <tr key={i.id}>
                    <td>
                      <Link to={"/issues/" + i.id}>
                        <strong>{i.title}</strong>
                      </Link>
                      <small className="d-block muted">
                        {i.submittedByName}
                      </small>
                    </td>
                    <td>{t("type." + i.type)}</td>
                    <td>{date(i.createdAt)}</td>
                    <td>
                      <StatusBadge status={i.status} />
                    </td>
                    <td>
                      <div className="d-flex gap-2 flex-wrap">
                        <button
                          className="btn btn-primary btn-sm"
                          disabled={m.isPending}
                          onClick={() => {
                            setError(null);
                            m.mutate({ issue: i });
                          }}
                        >
                          {t("admin.approve")}
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          disabled={m.isPending}
                          onClick={() => {
                            setError(null);
                            setReject(i);
                          }}
                        >
                          {t("admin.reject")}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SurfaceCard>
      {stats.data && (
        <div className="breakdowns">
          <SurfaceCard>
            <h2>{t("admin.statusStats")}</h2>
            {statuses.map((s) => (
              <div className="count-line" key={s}>
                <StatusBadge status={s} />
                <strong>{stats.data.countsByStatus[s] || 0}</strong>
              </div>
            ))}
          </SurfaceCard>
          <SurfaceCard>
            <h2>{t("admin.typeStats")}</h2>
            {types.map((s) => (
              <div className="count-line" key={s}>
                <span>{t("type." + s)}</span>
                <strong>{stats.data.countsByType[s] || 0}</strong>
              </div>
            ))}
          </SurfaceCard>
        </div>
      )}
      <RejectIssueDialog
        issue={reject}
        busy={m.isPending}
        error={error}
        onClose={() => {
          setReject(null);
          setError(null);
        }}
        onReject={(reason) => reject && m.mutate({ issue: reject, reason })}
      />
    </DashboardLayout>
  );
}
