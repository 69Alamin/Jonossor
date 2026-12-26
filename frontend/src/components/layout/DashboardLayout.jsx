import { useState } from "react";
import { useT } from "../../hooks/useTranslation";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopbar } from "./DashboardTopbar";
export function DashboardLayout({ children, admin = false }) {
  const { t } = useT();
  const [open, setOpen] = useState(false);
  return (
    <div className="dashboard-shell">
      <DashboardSidebar
        admin={admin}
        open={open}
        onClose={() => setOpen(false)}
      />
      {open && (
        <button
          className="side-overlay"
          aria-label={t("ui.close")}
          onClick={() => setOpen(false)}
        />
      )}
      <div className="dashboard-content">
        <DashboardTopbar onMenuToggle={() => setOpen(!open)} />
        <main className="dashboard-main">{children}</main>
      </div>
    </div>
  );
}
