import { BrainCircuit, Link2, Radar, ScrollText } from "lucide-react";
import { MotionSection } from "../components/MotionSection";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/I18nProvider";

const icons = [Radar, BrainCircuit, Link2, ScrollText];

export function FeaturesPage() {
  const { copy } = useI18n();

  return (
    <div className="page-stack">
      <MotionSection className="content-panel">
        <SectionHeader
          eyebrow={copy.features.eyebrow}
          title={copy.features.title}
          body={copy.features.intro}
        />
      </MotionSection>

      <div className="feature-grid">
        {copy.features.items.map((item, index) => {
          const Icon = icons[index] || Radar;
          return (
            <MotionSection className="content-panel feature-panel" key={item.title}>
              <div className="feature-title">
                <Icon size={18} />
                <h3>{item.title}</h3>
              </div>
              <p>{item.body}</p>
              <ul className="signal-list compact-list">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </MotionSection>
          );
        })}
      </div>
    </div>
  );
}
