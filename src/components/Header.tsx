import { useEffect, useRef, useState } from "react";
import { CV_URL } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import { LOCALE, type Lang } from "../i18n/types";
import type { UIKey } from "../i18n/ui";
import type { Route } from "../lib/router";
import { Link } from "./Link";
import { Logo } from "./Logo";

const PAGES: { href: string; label: UIKey; pages: Route["page"][] }[] = [
  { href: "/work", label: "title.work", pages: ["work", "project"] },
  { href: "/about", label: "title.about", pages: ["about"] },
  { href: "/contact", label: "title.contact", pages: ["contact"] },
];

const LANGS: { code: Lang; name: string }[] = [
  { code: "en", name: "English" },
  { code: "pt", name: "Português" },
];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div className="lang-switch" role="group" aria-label={t("header.language")}>
      {LANGS.map(({ code, name }) => (
        <button key={code} type="button" lang={LOCALE[code]} aria-pressed={lang === code} aria-label={name} onClick={() => setLang(code)}>
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header({ page }: { page: Route["page"] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { t, l } = useI18n();
  const close = () => setMenuOpen(false);

  // While the phone menu is open: Escape closes it and returns to the button,
  // and widening the window past the phone layout closes it too
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 721px)");
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label={t("header.home")} onClick={close}>
        <Logo />
      </Link>
      <LanguageSwitch />
      <button ref={menuButton} className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="nav" onClick={() => setMenuOpen((o) => !o)}>
        {t(menuOpen ? "header.close" : "header.menu")}
      </button>
      <nav id="nav" className={menuOpen ? "nav open" : "nav"} aria-label={t("nav.label")}>
        {PAGES.map(({ href, label, pages }) => (
          <Link key={href} href={href} aria-current={pages.includes(page) ? "page" : undefined} onClick={close}>
            {t(label)}
          </Link>
        ))}
        {CV_URL && (
          <a className="button" href={l(CV_URL)} target="_blank" rel="noopener noreferrer" onClick={close}>
            {t("header.cv")}
          </a>
        )}
      </nav>
    </header>
  );
}
