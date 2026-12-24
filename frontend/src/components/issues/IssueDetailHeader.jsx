import { MapPin, CalendarDays } from "lucide-react";
import { useT } from "../../hooks/useTranslation";
import { useDistrictLabel } from "../../hooks/useMetadata";
import { SurfaceCard } from "../common/SurfaceCard";
import { TypeIcon } from "./TypeIcon";
import { StatusBadge } from "./StatusBadge";
export function IssueDetailHeader({ issue: i }) {
  const { t, date } = useT(),
    district = useDistrictLabel();
  return (
    <SurfaceCard className="detail-header">
      <div className="detail-icon">
        <TypeIcon type={i.type} />
      </div>
      <div>
        <h1>{i.title}</h1>
        <div className="detail-meta">
          <StatusBadge status={i.status} />
          <span>{t("type." + i.type)}</span>
          <span>
            <MapPin size={17} /> {district(i.district)}
          </span>
          <span>
            <CalendarDays size={17} /> {date(i.createdAt)}
          </span>
        </div>
        <p className="preserve">{i.description}</p>
        {i.rejectionReason && (
          <div className="alert alert-warning">
            {t("details.rejectionReason", {
              reason: i.rejectionReason,
            })}
          </div>
        )}
      </div>
    </SurfaceCard>
  );
}
