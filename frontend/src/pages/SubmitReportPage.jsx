import { useT } from "../hooks/useTranslation";
import { DashboardLayout } from "../components/layout/DashboardLayout";
import { IssueForm } from "../components/issues/IssueForm";
import { GuidanceCard } from "../components/issues/GuidanceCard";
export default function SubmitReportPage() {
  const { t } = useT();
  return (
    <DashboardLayout>
      <div className="page-heading">
        <div>
          <h1>{t("ui.submitTitle")}</h1>
          <p>{t("ui.submitIntro")}</p>
        </div>
      </div>
      <div className="split-form">
        <IssueForm />
        <GuidanceCard />
      </div>
    </DashboardLayout>
  );
}
