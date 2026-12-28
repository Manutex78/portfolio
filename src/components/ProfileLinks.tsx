import { CV_URL } from "../data/content";
import { SOCIALS } from "../data/socials";
import { useI18n } from "../i18n/LanguageContext";

export function ProfileLinks() {
  const { t, l } = useI18n();
  const links = [...SOCIALS, ...(CV_URL ? [{ label: t("footer.cv"), href: l(CV_URL) }] : [])];
  return (
    <ul className="profile-links">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
