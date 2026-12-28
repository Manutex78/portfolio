import { Suspense, useEffect } from "react";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { FULL_NAME } from "./data/content";
import { useI18n } from "./i18n/LanguageContext";
import type { UIKey } from "./i18n/ui";
import { lazyPage } from "./lib/lazyPage";
import { useRoute, type Route } from "./lib/router";
import { Home } from "./pages/Home";

const Work = lazyPage(() => import("./pages/Work").then((m) => m.Work));
const Project = lazyPage(() => import("./pages/Project").then((m) => m.Project));
const About = lazyPage(() => import("./pages/About").then((m) => m.About));
const Contact = lazyPage(() => import("./pages/Contact").then((m) => m.Contact));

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

  // Once the first page is up, fetch the others so the next click opens at once
  useEffect(() => {
    for (const { preload } of [Work, Project, About, Contact]) preload();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t("skip")}
      </a>
      <Header page={page} />
      {/* tabIndex lets the skip link and navigate() move focus here */}
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="page-loading" />}>
          {page === "home" ? (
            <Home />
          ) : route.page === "project" ? (
            <Project key={route.slug} slug={route.slug} />
          ) : page === "work" ? (
            <Work />
          ) : page === "about" ? (
            <About />
          ) : page === "contact" ? (
            <Contact />
          ) : (
            <section className="section">
              <h1 className="title">{title}</h1>
              <p className="body">{t("notFound.text")}</p>
            </section>
          )}
        </Suspense>
      </main>
      <Footer short={page === "contact"} />
    </>
  );
}
