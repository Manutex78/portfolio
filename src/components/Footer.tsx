import { EMAIL, FULL_NAME } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import { ProfileLinks } from "./ProfileLinks";

// The cobalt block that closes every page: how to get in touch.
// The Contact page already says all that, so there it's only the last line
export function Footer({ short }: { short: boolean }) {
  const { t } = useI18n();
  return (
    <footer className={short ? "site-footer short" : "site-footer"}>
      {!short && (
        <>
          <h2 className="talk">{t("contact.talk")}</h2>
          <a className="email" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </>
      )}
      <div className="footer-bar">
        {!short && <ProfileLinks />}
        <p>{FULL_NAME}, Porto</p>
      </div>
    </footer>
  );
}
