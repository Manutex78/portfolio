import { useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { FULL_NAME } from "./data/content";
import { useI18n } from "./i18n/LanguageContext";
import type { UIKey } from "./i18n/ui";
import { useRoute, type Route } from "./lib/router";
import { Home } from "./pages/Home";
import { Project } from "./pages/Project";
import { Work } from "./pages/Work";

const PAGE_TITLE: Record<Exclude<Route["page"], "home" | "project">, UIKey> = {
  work: "title.work",
  about: "title.about",
  contact: "title.contact",
  notFound: "title.notFound",
};

export default function App() {
  const route = useRoute();
  const { page } = route;
  const { t } = useI18n();
  const title = page === "home" || page === "project" ? null : t(PAGE_TITLE[page]);

  useEffect(() => {
    // A project page sets its own title, once it knows the project's name
    if (page !== "project") document.title = title ? `${title} | ${FULL_NAME}` : t("meta.title");
  }, [page, title, t]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <Header page={page} />
      {/* tabIndex lets the skip link and navigate() move focus here */}
      <main id="main" tabIndex={-1}>
        {page === "home" ? (
          <Home />
        ) : route.page === "project" ? (
          <Project key={route.slug} slug={route.slug} />
        ) : page === "work" ? (
          <Work />
        ) : (
          <section className="section">
            <h1 className="title">{title}</h1>
            <p className="body">{t(page === "notFound" ? "notFound.text" : "wip.text")}</p>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
