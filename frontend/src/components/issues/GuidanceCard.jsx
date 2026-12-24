import { CheckCircle2 } from "lucide-react";
import { useT } from "../../hooks/useTranslation";
import { SurfaceCard } from "../common/SurfaceCard";
export function GuidanceCard() {
  const { t } = useT();
  return (
    <SurfaceCard className="guidance">
      <h2>{t("ui.guidance")}</h2>
      {["guide1", "guide2", "guide3"].map((k) => (
        <p key={k}>
          <CheckCircle2 size={23} />
          {t("ui." + k)}
        </p>
      ))}
    </SurfaceCard>
  );
}
