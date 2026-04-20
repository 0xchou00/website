import { Link } from "react-router-dom";
import { ArrowRight, Server, ShieldCheck } from "lucide-react";
import { MotionSection } from "../components/MotionSection";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/I18nProvider";
import { getRuntimeConfig } from "../services/runtime";

export function HomePage() {
  const { copy } = useI18n();
  const { apiUrl } = getRuntimeConfig();

  return (
    <div className="page-stack">
      <MotionSection className="hero-panel">
        <div className="hero-copy">
          <span className="eyebrow">{copy.home.eyebrow}</span>
          <h1>{copy.home.title}</h1>
          <p className="hero-subtitle">{copy.home.subtitle}</p>
          <p className="lead-copy">{copy.home.lead}</p>

          <div className="hero-actions">
            <Link className="button button-primary" to="/features">
              {copy.common.readFeatures}
              <ArrowRight size={16} />
            </Link>
            <Link className="button button-secondary" to="/lab">
              {copy.common.viewLab}
            </Link>
            <a
              className="button button-secondary"
              href="https://github.com/0xchou00/0xchou00-tool/blob/main/docs/TECHNICAL.md"
              target="_blank"
              rel="noreferrer"
            >
              {copy.common.openDocs}
            </a>
          </div>
        </div>

        <div className="hero-console">
          <div className="console-row">
            <Server size={16} />
            <span>{copy.common.apiLabel}</span>
          </div>
          <pre>{apiUrl || copy.common.notConfigured}</pre>
          <div className="console-row">
            <ShieldCheck size={16} />
            <span>{copy.meta.tagline}</span>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="content-panel split-layout">
        <div>
          <SectionHeader
            eyebrow={copy.home.scopeTitle}
            title={copy.home.scopeTitle}
            body={copy.home.scopeBody}
          />
        </div>
        <ul className="signal-list">
          {copy.home.scopeList.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </MotionSection>

      <MotionSection className="content-panel">
        <SectionHeader
          eyebrow={copy.home.architectureTitle}
          title={copy.home.architectureTitle}
          body={copy.home.architectureBody}
        />
        <div className="architecture-grid">
          {copy.home.architecture.map((item, index) => (
            <article className="architecture-card" key={item.title}>
              <span className="step-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="content-panel">
        <SectionHeader
          eyebrow={copy.home.entryPointsTitle}
          title={copy.home.entryPointsTitle}
          body={copy.home.entryPointsBody}
        />
        <div className="entry-grid">
          <Link className="entry-card" to="/features">
            <h3>{copy.nav.features}</h3>
            <p>{copy.features.intro}</p>
          </Link>
          <Link className="entry-card" to="/lab">
            <h3>{copy.nav.lab}</h3>
            <p>{copy.lab.intro}</p>
          </Link>
          <Link className="entry-card" to="/feedback">
            <h3>{copy.nav.feedback}</h3>
            <p>{copy.feedback.intro}</p>
          </Link>
        </div>
      </MotionSection>
    </div>
  );
}
