import { useT } from "../hooks/useTranslation";
import { useAuth } from "../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { Link } from "react-router-dom";
import { Plus, FileText, Clock, CheckCircle2 } from "lucide-react";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorNotice } from "../components/common/ErrorNotice";
import { StatCard } from "../components/common/StatCard";
import { SurfaceCard } from "../components/common/SurfaceCard";
import { EmptyState } from "../components/common/EmptyState";
import { TypeIcon } from "../components/issues/TypeIcon";
import { StatusBadge } from "../components/issues/StatusBadge";

export default function CitizenDashboardPage() {
  const { t, date } = useT(),
    { user } = useAuth();
  const q = useQuery({
    queryKey: ["issues", "mine", user?.email],
    queryFn: ({ signal }) => api("/api/issues/my", { signal }),
  });
  const list = q.data || [];
  return (
    <DashboardLayout>
      <div className="page-heading">
        <div>
          <h1>{t("ui.overview")}</h1>
          <p>{t("ui.dashboardIntro")}</p>
        </div>
        <Link to="/issues/new" className="btn btn-primary">
          <Plus size={20} /> {t("ui.report")}
        </Link>
      </div>
      {q.isLoading ? (
        <LoadingState />
      ) : q.isError ? (
        <ErrorNotice error={q.error} retry={() => q.refetch()} />
      ) : (
        <>
          <div className="stats-grid">
            <StatCard
              label={t("ui.submissions")}
              count={list.length}
              icon={<FileText />}
            />
            <StatCard
              label={t("ui.pending")}
              count={list.filter((i) => i.status === "PENDING_APPROVAL").length}
              icon={<Clock />}
            />
            <StatCard
              label={t("ui.published")}
              count={list.filter((i) => i.publiclyVisible).length}
              icon={<CheckCircle2 />}
            />
          </div>
          <SurfaceCard className="list-panel">
            <h2>{t("ui.recentReports")}</h2>
            {!list.length ? (
              <EmptyState>{t("my.empty")}</EmptyState>
            ) : (
              list.map((i) => (
                <div className="report-row" key={i.id}>
                  <TypeIcon type={i.type} />
                  <div className="report-text">
                    <Link to={"/issues/" + i.id}>
                      <strong>{i.title}</strong>
                    </Link>
                    <small className="muted">
                      {t("type." + i.type)} · {date(i.createdAt)}
                    </small>
                    {i.rejectionReason && (
                      <div className="rejection">
                        {t("details.rejectionReason", {
                          reason: i.rejectionReason,
                        })}
                      </div>
                    )}
                  </div>
                  <StatusBadge status={i.status} />
                  <Link
                    className="btn btn-outline-secondary"
                    to={"/issues/" + i.id}
                  >
                    {t("ui.view")}
                  </Link>
                </div>
              ))
            )}
          </SurfaceCard>
        </>
      )}
    </DashboardLayout>
  );
}
