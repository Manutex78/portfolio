import { CV_URL, EMAIL, FULL_NAME } from "../data/content";
import { SOCIALS } from "../data/socials";
import { useI18n } from "../i18n/LanguageContext";

// The cobalt block that closes every page: how to get in touch
export function Footer() {
  const { t, l } = useI18n();
  return (
    <footer className="site-footer">
      <h2 className="talk">{t("contact.talk")}</h2>
      <a className="email" href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className="footer-bar">
        <ul>
          {SOCIALS.map(({ label, href }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
          {CV_URL && (
            <li>
              <a href={l(CV_URL)} target="_blank" rel="noopener noreferrer">
                {t("footer.cv")}
              </a>
            </li>
          )}
        </ul>
        <p>{FULL_NAME}, Porto</p>
      </div>
    </footer>
  );
}
