import {
  Scale,
  ShieldCheck,
  MessageSquareWarning,
  Building2,
  FileText,
} from "lucide-react";

export function TypeIcon({ type }) {
  const Icon =
    {
      CORRUPTION: Scale,
      CRIME: ShieldCheck,
      FAKE_NEWS: MessageSquareWarning,
      PUBLIC_SERVICE: Building2,
    }[type] || FileText;
  return (
    <span className="type-icon">
      <Icon size={26} />
    </span>
  );
}
