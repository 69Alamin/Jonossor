import { useT } from "../../hooks/useTranslation";
import { SurfaceCard } from "../common/SurfaceCard";
import { LoadingState } from "../common/LoadingState";
import { ErrorNotice } from "../common/ErrorNotice";
import { EmptyState } from "../common/EmptyState";
import { SafeExternalLink } from "../common/SafeExternalLink";
export function Timeline({ query: tl }) {
  const { t, date } = useT();
  return (
    <SurfaceCard>
      <h2>{t("details.timelineTitle")}</h2>
      {tl.isLoading ? (
        <LoadingState />
      ) : tl.isError ? (
        <ErrorNotice error={tl.error} retry={() => tl.refetch()} />
      ) : !tl.data?.length ? (
        <EmptyState>{t("details.emptyTimeline")}</EmptyState>
      ) : (
        <ol className="timeline">
          {tl.data.map((entry) => {
            const key = entry.systemKey;
            const title = key
              ? t("timeline.system." + key, {
                  defaultValue: entry.title,
                })
              : entry.title;
            const details =
              key && ["ISSUE_REPORTED", "ISSUE_APPROVED"].includes(key)
                ? t("timeline.system." + key + ".details")
                : entry.details;
            return (
              <li key={entry.id}>
                <time>{date(entry.entryDate)}</time>
                <div className="timeline-content">
                  <h3>{title}</h3>
                  <p className="preserve">{details}</p>
                  <small className="muted">
                    {entry.systemGenerated
                      ? t("details.system")
                      : entry.addedByName &&
                        t("details.addedBy", {
                          name: entry.addedByName,
                        })}
                  </small>
                  {entry.sourceLink && (
                    <div>
                      <SafeExternalLink url={entry.sourceLink}>
                        {t("details.timelineSource")}
                      </SafeExternalLink>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </SurfaceCard>
  );
}
