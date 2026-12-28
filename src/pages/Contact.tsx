import { useState, type FormEvent } from "react";
import { ProfileLinks } from "../components/ProfileLinks";
import { contact, EMAIL } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";

export function Contact() {
  const { t, l } = useI18n();
  return (
    <section className="bleed contact">
      <h1 className="talk">{t("contact.talk")}</h1>
      <div className="contact-columns">
        <div>
          <p className="lead">{l(contact.lead)}</p>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <ProfileLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

// shortcut: no server behind the form, it fills in an email in the visitor's own app; upgrade when the messages API exists
function ContactForm() {
  const { t } = useI18n();
  const [opened, setOpened] = useState(false);

  const openEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (name: string) => String(data.get(name)).trim();
    const subject = t("contact.subject", { name: field("name") });
    // Email links write a line break as CR LF
    const body = `${field("message")}\n\n${field("name")}\n${field("email")}`.replace(/\r?\n/g, "\r\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={openEmail}>
      <label>
        {t("contact.name")}
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        {t("contact.emailLabel")}
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        {t("contact.message")}
        <textarea name="message" rows={5} required />
      </label>
      <button type="submit" className="button dark">
        {t("contact.send")}
      </button>
      {/* The page can't know whether an email app opened. Always present, so screen readers announce the change */}
      <p role="status">{opened && t("contact.opened", { email: EMAIL })}</p>
    </form>
  );
}
