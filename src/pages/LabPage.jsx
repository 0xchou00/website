import { MotionSection } from "../components/MotionSection";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/I18nProvider";
import { getRuntimeConfig } from "../services/runtime";

export function LabPage() {
  const { copy } = useI18n();
  const { apiUrl } = getRuntimeConfig();
  const resolvedApi = apiUrl || "https://set-vite-api-url.example";

  const commands = [
    `uvicorn main:app --reload`,
    `curl -X POST ${resolvedApi}/ingest -H "Content-Type: application/json" -H "X-API-Key: siem-analyst-dev-key" -d '{"source_type":"ssh","lines":["Apr 19 12:00:01 sensor sshd[101]: Failed password for invalid user admin from 198.51.100.77 port 51001 ssh2","Apr 19 12:00:08 sensor sshd[102]: Failed password for invalid user admin from 198.51.100.77 port 51002 ssh2","Apr 19 12:00:15 sensor sshd[103]: Failed password for invalid user admin from 198.51.100.77 port 51003 ssh2","Apr 19 12:00:22 sensor sshd[104]: Failed password for invalid user admin from 198.51.100.77 port 51004 ssh2","Apr 19 12:00:29 sensor sshd[105]: Failed password for invalid user admin from 198.51.100.77 port 51005 ssh2"]}'`,
    `curl -X POST ${resolvedApi}/ingest -H "Content-Type: application/json" -H "X-API-Key: siem-analyst-dev-key" -d '{"source_type":"nginx","lines":["198.51.100.77 - - [19/Apr/2026:12:01:01 +0000] \\"GET /.env HTTP/1.1\\" 404 162 \\"-\\" \\"curl/8.0\\"","198.51.100.77 - - [19/Apr/2026:12:01:05 +0000] \\"GET /phpmyadmin HTTP/1.1\\" 404 162 \\"-\\" \\"curl/8.0\\"","198.51.100.77 - - [19/Apr/2026:12:01:09 +0000] \\"GET /wp-login.php HTTP/1.1\\" 404 162 \\"-\\" \\"curl/8.0\\""]}'`,
    `curl "${resolvedApi}/alerts?since_minutes=60" -H "X-API-Key: siem-viewer-dev-key"`,
  ];

  return (
    <div className="page-stack">
      <MotionSection className="content-panel">
        <SectionHeader eyebrow={copy.lab.eyebrow} title={copy.lab.title} body={copy.lab.intro} />
      </MotionSection>

      <MotionSection className="content-panel">
        <SectionHeader
          eyebrow={copy.lab.workflowTitle}
          title={copy.lab.workflowTitle}
        />
        <div className="workflow-grid">
          {copy.lab.workflow.map((item) => (
            <article className="workflow-card" key={item.step}>
              <span>{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="content-panel split-layout">
        <div>
          <SectionHeader eyebrow={copy.lab.observeTitle} title={copy.lab.observeTitle} />
          <ul className="signal-list">
            {copy.lab.observe.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="docs-card">
          <a href={copy.lab.docsHref} target="_blank" rel="noreferrer" className="docs-link">
            {copy.lab.docsLabel}
          </a>
          <p>{copy.meta.tagline}</p>
        </div>
      </MotionSection>

      <div className="command-stack">
        {commands.map((command, index) => (
          <MotionSection className="command-card" key={command}>
            <span className="eyebrow">
              {copy.lab.commandsTitle} {index + 1}
            </span>
            <pre>{command}</pre>
          </MotionSection>
        ))}
      </div>
    </div>
  );
}
