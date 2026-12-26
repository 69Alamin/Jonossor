import { useT } from "../../hooks/useTranslation";
import { useDistrictLabel } from "../../hooks/useMetadata";
import { TypeIcon } from "./TypeIcon";
import { StatusBadge } from "./StatusBadge";
import { Link } from "react-router-dom";
import { MapPin, CalendarDays, ArrowRight } from "lucide-react";

export function IssueCard({ issue }) {
  const { t, date, num } = useT(),
    district = useDistrictLabel();
  return (
    <article className="issue-card panel">
      <div className="issue-card-top">
        <TypeIcon type={issue.type} />
        <span className="muted">{t("type." + issue.type)}</span>
        <StatusBadge status={issue.status} />
      </div>
      <Link to={"/issues/" + issue.id} className="issue-title">
        {issue.title}
      </Link>
      <p className="issue-summary">{issue.description}</p>
      <div className="meta">
        <span>
          <MapPin size={15} />
          {district(issue.district)}
        </span>
        <span>
          <CalendarDays size={15} />
          {date(issue.updatedAt || issue.createdAt)}
        </span>
      </div>
      {issue.status !== "RESOLVED" && (
        <small className="muted">
          {t("details.unresolvedDays", { n: num(issue.daysUnresolved) })}
        </small>
      )}
      <div className="card-footer-link">
        <Link to={"/issues/" + issue.id}>
          {t("ui.view")} <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}
