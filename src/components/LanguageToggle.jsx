import { Languages } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";

export function LanguageToggle() {
  const { language, setLanguage, copy } = useI18n();

  return (
    <button
      type="button"
      className="control-button"
      onClick={() => setLanguage(language === "en" ? "fr" : "en")}
      aria-label={`${copy.common.language}: ${language === "en" ? "FR" : "EN"}`}
    >
      <Languages size={16} />
      <span>{language === "en" ? "FR" : "EN"}</span>
    </button>
  );
}
