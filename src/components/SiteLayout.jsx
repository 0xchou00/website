import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Mail } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";
import { useI18n } from "../i18n/I18nProvider";

export function SiteLayout({ children, theme, onToggleTheme }) {
  const { copy } = useI18n();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.title = copy.meta.siteTitle;
  }, [copy.meta.siteTitle]);

  const navItems = [
    { to: "/", label: copy.nav.home },
    { to: "/features", label: copy.nav.features },
    { to: "/lab", label: copy.nav.lab },
    { to: "/about", label: copy.nav.about },
    { to: "/feedback", label: copy.nav.feedback },
  ];

  return (
    <div className="site-shell">
      <div className="site-grid" />
      <header className="site-header">
        <NavLink className="brand" to="/">
          <div className="brand-mark">
            <img src="/brand-mark.svg" alt="0xchou00 mark" />
          </div>
          <div>
            <span className="eyebrow">[0xchou00]</span>
            <strong>{copy.meta.siteTitle}</strong>
          </div>
        </NavLink>

        <div className="header-controls">
          <nav className="site-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="control-row">
            <LanguageToggle />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>

      <main className="page-shell">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -20 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
            }
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="site-footer">
        <div>
          <span className="eyebrow">0xchou00</span>
          <p>{copy.footer.text}</p>
        </div>
        <Link className="footer-link" to="/feedback">
          <Mail size={16} />
          <span>{copy.common.contact}</span>
        </Link>
      </footer>
    </div>
  );
}
