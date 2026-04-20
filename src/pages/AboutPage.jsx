import { Github, Linkedin, UserRound } from "lucide-react";
import { MotionSection } from "../components/MotionSection";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/I18nProvider";

export function AboutPage() {
  const { copy } = useI18n();

  return (
    <div className="page-stack">
      <MotionSection className="content-panel about-hero">
        <div>
          <span className="eyebrow">{copy.about.eyebrow}</span>
          <h1>{copy.about.title}</h1>
          <p className="hero-subtitle">{copy.about.alias}</p>
          <p className="lead-copy">{copy.about.bio}</p>
          <p className="support-copy">{copy.about.role}</p>
        </div>
        <div className="about-badge">
          <UserRound size={44} />
        </div>
      </MotionSection>

      <div className="info-grid">
        <MotionSection className="content-panel">
          <SectionHeader eyebrow={copy.about.focusTitle} title={copy.about.focusTitle} />
          <ul className="signal-list">
            {copy.about.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </MotionSection>

        <MotionSection className="content-panel">
          <SectionHeader eyebrow={copy.about.interestsTitle} title={copy.about.interestsTitle} />
          <ul className="signal-list">
            {copy.about.interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </MotionSection>
      </div>

      <MotionSection className="content-panel">
        <SectionHeader eyebrow={copy.about.linksTitle} title={copy.about.linksTitle} />
        <div className="link-row">
          <a className="button button-secondary" href="https://github.com/0xchou00" target="_blank" rel="noreferrer">
            <Github size={16} />
            <span>{copy.about.github}</span>
          </a>
          <a
            className="button button-secondary"
            href="https://www.linkedin.com/in/omar-chouhani"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={16} />
            <span>{copy.about.linkedin}</span>
          </a>
        </div>
      </MotionSection>
    </div>
  );
}
