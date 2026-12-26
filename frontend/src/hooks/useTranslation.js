import { useTranslation } from "react-i18next";
import "../i18n";
export function useT() {
  const { t, i18n } = useTranslation();
  return {
    t,
    lang: i18n.language,
    date: (v) =>
      v
        ? new Date(v).toLocaleDateString(
            i18n.language === "bn" ? "bn-BD" : "en-GB",
            { day: "numeric", month: "short", year: "numeric" },
          )
        : t("date.missing"),
    num: (v) => v.toLocaleString(i18n.language === "bn" ? "bn-BD" : "en-US"),
    toggle: () => {
      const l = i18n.language === "bn" ? "en" : "bn";
      i18n.changeLanguage(l);
      localStorage.setItem("lang", l);
      document.documentElement.lang = l;
    },
  };
}
