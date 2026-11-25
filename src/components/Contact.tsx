import { useEffect, useState, type FormEvent } from "react";
import { EMAIL } from "../data/content";
import { SOCIALS } from "../data/socials";
import { useLocalTime } from "../hooks/useClock";
import { useI18n } from "../i18n/LanguageContext";
import { Rich } from "../i18n/Rich";

// The time in Portugal, ticking over on the minute
function LocalTime() {
  const { t } = useI18n();
  const time = useLocalTime();
  return (
    <p className="local-time">
      <i className="fa-regular fa-clock" aria-hidden="true" />
      <span>
        <Rich text={t("contact.time", { time })} />
      </span>
    </p>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  // There's no server behind the form yet: submitting opens the visitor's mail app with the message filled in
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(t("contact.subject", { name }));
    const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
    location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      // Clipboard can be blocked; fall back to the mail app
      location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section className="section container" id="contact" tabIndex={-1}>
      <div className="contact-panel invert">
        <div>
          <h2 className="contact-lead">{t("contact.lead")}</h2>
          <p className="contact-text">{t("contact.text")}</p>
          <LocalTime />
        </div>

        <div className="contact-side">
          <form className="contact-form" onSubmit={send}>
            <label className="field">
              <span>{t("contact.name")}</span>
              <input name="name" type="text" autoComplete="name" required placeholder={t("contact.namePlaceholder")} />
            </label>
            <label className="field">
              <span>{t("contact.emailLabel")}</span>
              <input name="email" type="email" autoComplete="email" required placeholder={t("contact.emailPlaceholder")} />
            </label>
            <label className="field">
              <span>{t("contact.message")}</span>
              <textarea name="message" required placeholder={t("contact.messagePlaceholder")} />
            </label>
            <button type="submit" className="btn btn-primary">
              <i className="fa-solid fa-paper-plane" aria-hidden="true" /> {t("contact.send")}
            </button>
          </form>
          <p className="contact-or">{t("contact.or")}</p>
          <button type="button" className="btn btn-ghost copy-btn" onClick={copyEmail} title={t("contact.copyLabel")}>
            <i className={`fa-solid ${copied ? "fa-check" : "fa-copy"}`} aria-hidden="true" />
            <span aria-live="polite">{copied ? t("contact.copied") : EMAIL}</span>
          </button>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                <i className={`fa-brands ${s.icon}`} aria-hidden="true" /> {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
