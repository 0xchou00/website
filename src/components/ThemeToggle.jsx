import { Moon, Sun } from "lucide-react";
import { useI18n } from "../i18n/I18nProvider";

export function ThemeToggle({ theme, onToggle }) {
  const { copy } = useI18n();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="control-button"
      onClick={onToggle}
      aria-label={`${copy.common.theme}: ${isDark ? copy.common.dark : copy.common.light}`}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{isDark ? copy.common.dark : copy.common.light}</span>
    </button>
  );
}
