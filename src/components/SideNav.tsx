import { useI18n } from "../i18n/LanguageContext";
import type { UIKey } from "../i18n/ui";

interface SideNavProps {
  sections: { id: string; label: UIKey }[];
  activeId: string | null;
}

// A slim numbered menu fixed to the left edge on wide screens; it follows the scroll
// and marks the section on screen. The links are in-page, so useSectionNav glides to them.
export function SideNav({ sections, activeId }: SideNavProps) {
  const { t } = useI18n();

  return (
    <nav className="side-nav" aria-label={t("nav.side")}>
      {sections.map(({ id, label }, i) => (
        <a
          key={id}
          href={`#${id}`}
          className={activeId === id ? "active" : undefined}
          aria-current={activeId === id ? "true" : undefined}
        >
          <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
          {/* Shown as a tooltip on hover and keyboard focus; read by screen readers as the link name */}
          <span className="side-nav-label">{t(label)}</span>
        </a>
      ))}
    </nav>
  );
}
