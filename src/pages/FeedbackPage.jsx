import { useMemo, useState } from "react";
import { Send } from "lucide-react";
import { MotionSection } from "../components/MotionSection";
import { SectionHeader } from "../components/SectionHeader";
import { useI18n } from "../i18n/I18nProvider";
import { sendFeedback } from "../services/feedback";

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function FeedbackPage() {
  const { copy } = useI18n();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    kind: "idle",
    message: "",
  });

  const errors = useMemo(() => copy.feedback.errors, [copy.feedback.errors]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.message.trim()) {
      setStatus({
        kind: "error",
        message: errors.messageRequired,
      });
      return;
    }

    if (form.email.trim() && !isValidEmail(form.email.trim())) {
      setStatus({
        kind: "error",
        message: errors.emailInvalid,
      });
      return;
    }

    setStatus({
      kind: "loading",
      message: copy.feedback.sending,
    });

    const result = await sendFeedback({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      source: "0xchou00-website",
    });

    if (!result.ok) {
      setStatus({
        kind: "error",
        message:
          result.code === "endpoint_missing"
            ? errors.endpointMissing
            : errors.requestFailed,
      });
      return;
    }

    setForm({
      name: "",
      email: "",
      message: "",
    });
    setStatus({
      kind: "success",
      message: copy.feedback.success,
    });
  }

  function updateField(key, value) {
    setForm((current) => ({ ...current, [key]: value }));
    if (status.kind !== "idle") {
      setStatus({ kind: "idle", message: "" });
    }
  }

  return (
    <div className="page-stack">
      <MotionSection className="content-panel">
        <SectionHeader
          eyebrow={copy.feedback.eyebrow}
          title={copy.feedback.title}
          body={copy.feedback.intro}
        />
      </MotionSection>

      <MotionSection className="content-panel feedback-panel">
        <form className="feedback-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>{copy.feedback.fields.name}</span>
            <input
              type="text"
              autoComplete="name"
              value={form.name}
              placeholder={copy.feedback.placeholders.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </label>

          <label className="field">
            <span>{copy.feedback.fields.email}</span>
            <input
              type="email"
              autoComplete="email"
              value={form.email}
              placeholder={copy.feedback.placeholders.email}
              onChange={(event) => updateField("email", event.target.value)}
            />
          </label>

          <label className="field">
            <span>{copy.feedback.fields.message}</span>
            <textarea
              required
              value={form.message}
              placeholder={copy.feedback.placeholders.message}
              onChange={(event) => updateField("message", event.target.value)}
              rows={7}
            />
          </label>

          <button className="button button-primary submit-button" type="submit" disabled={status.kind === "loading"}>
            <Send size={16} />
            <span>{status.kind === "loading" ? copy.feedback.sending : copy.feedback.submit}</span>
          </button>
        </form>

        <div className={`feedback-status ${status.kind}`} aria-live="polite">
          {status.message || copy.feedback.intro}
        </div>
      </MotionSection>
    </div>
  );
}
