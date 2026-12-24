import { IssueFilters } from "../components/issues/IssueFilters";
import { Pagination } from "../components/common/Pagination";
import { useT } from "../hooks/useTranslation";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../services/api";
import { PublicLayout } from "../components/layout/PublicLayout";
import { LoadingState } from "../components/common/LoadingState";
import { ErrorNotice } from "../components/common/ErrorNotice";
import { EmptyState } from "../components/common/EmptyState";
import { IssueCard } from "../components/issues/IssueCard";

export default function HomePage() {
  const { t, num } = useT(),
    [params, setParams] = useSearchParams(),
    { user } = useAuth();
  const filters = {
    keyword: params.get("keyword") || "",
    district: params.get("district") || "",
    status: params.get("status") || "",
    type: params.get("type") || "",
    sort: params.get("sort") || "newest",
  };
  const [draft, setDraft] = useState(filters);
  const page = Math.max(0, Number(params.get("page")) || 0);
  useEffect(() => {
    setDraft(filters);
    if (params.has("explore"))
      document.getElementById("results")?.scrollIntoView({ block: "start" });
  }, [params.toString()]);
  const q = useQuery({
    queryKey: ["issues", "public", filters, page, user?.email],
    queryFn: ({ signal }) =>
      api(
        "/api/issues?" +
          new URLSearchParams({ ...filters, page: String(page), size: "9" }),
        { signal, guestRetry: true },
      ),
  });
  function apply(f = draft, p = 0) {
    setParams(
      Object.fromEntries(
        Object.entries({ ...f, page: String(p) }).filter(([, v]) => v !== ""),
      ),
    );
  }
  return (
    <PublicLayout>
      <section className="hero">
        <h1>{t("ui.homeTitle")}</h1>
        <p>{t("ui.homeIntro")}</p>
      </section>
      <IssueFilters draft={draft} setDraft={setDraft} apply={apply} />
      <div className="section-title" id="results">
        <h2>{t("home.resultsTitle")}</h2>
        {q.data && (
          <span className="muted">
            {t("home.resultCount", {
              n: num(q.data.totalElements),
              defaultValue: "{n}",
            })}
          </span>
        )}
      </div>
      {q.isLoading ? (
        <LoadingState />
      ) : q.isError ? (
        <ErrorNotice error={q.error} retry={() => q.refetch()} />
      ) : !q.data?.content.length ? (
        <EmptyState>{t("home.empty")}</EmptyState>
      ) : (
        <div className="issue-grid">
          {q.data.content.map((i) => (
            <IssueCard key={i.id} issue={i} />
          ))}
        </div>
      )}
      {q.data && (
        <Pagination
          page={page}
          totalPages={q.data.totalPages}
          onPageChange={(p) => apply(filters, p)}
        />
      )}
    </PublicLayout>
  );
}
