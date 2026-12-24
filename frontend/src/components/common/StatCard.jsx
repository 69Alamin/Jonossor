import { useT } from "../../hooks/useTranslation";

export function StatCard({ label, count, icon }) {
  const { num } = useT();
  return (
    <div className="stat-card">
      {icon && <span className="stat-icon">{icon}</span>}
      <div>
        <strong>{num(count)}</strong>
        <div>{label}</div>
      </div>
    </div>
  );
}
