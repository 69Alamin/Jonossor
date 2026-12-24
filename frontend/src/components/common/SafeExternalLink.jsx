import { safeUrl } from "../../utils/safeUrl";
import { ExternalLink } from "lucide-react";

export function SafeExternalLink({ url, children }) {
  const href = safeUrl(url);
  return href ? (
    <a
      className="source-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ExternalLink size={15} />
    </a>
  ) : null;
}
