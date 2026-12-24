import { useT } from "../../hooks/useTranslation";

export function LanguageToggle() {
  const { t, lang, toggle } = useT();
  return (
    <button
      className="btn btn-outline-secondary lang"
      onClick={toggle}
      aria-label={t("nav.switchLanguage")}
    >
      {lang === "en" ? "বাংলা" : "English"}
    </button>
  );
}
