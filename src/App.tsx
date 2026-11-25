import { useEffect, useRef } from "react";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { FloatingActions } from "./components/FloatingActions";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MissionLog } from "./components/MissionLog";
import { ProjectPage } from "./components/ProjectPage";
import { Projects } from "./components/Projects";
import { SideNav } from "./components/SideNav";
import { Skills } from "./components/Skills";
import { curatedProjects, GITHUB_USER } from "./data/content";
import { useGithubProjects } from "./hooks/useGithubProjects";
import { useRoute } from "./hooks/useRoute";
import { useSectionNav } from "./hooks/useSectionNav";
import { useI18n } from "./i18n/LanguageContext";
import type { UIKey } from "./i18n/ui";
import { NAV_OFFSET } from "./lib/scroll";
import { projectSlug } from "./lib/projects";

const SECTIONS: { id: string; label: UIKey }[] = [
  { id: "about", label: "nav.about" },
  { id: "journey", label: "nav.journey" },
  { id: "skills", label: "nav.skills" },
  { id: "projects", label: "nav.projects" },
  { id: "contact", label: "nav.contact" },
];
const SECTION_IDS = SECTIONS.map((s) => s.id);

export default function App() {
  const activeId = useSectionNav(SECTION_IDS);
  const github = useGithubProjects(GITHUB_USER, curatedProjects);
  const route = useRoute();
  const { t } = useI18n();
  const wasProject = useRef(false);

  const isProject = route.kind === "project";
  const slug = isProject ? route.slug : "";

  // Moving between the home page and a project's page: a project opens at its top; going back
  // lands on the section named in the link (e.g. #projects), or at the top
  useEffect(() => {
    if (isProject) {
      window.scrollTo({ top: 0, behavior: "instant" });
    } else {
      const id = location.hash.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        window.scrollTo({ top: id === "top" ? 0 : target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET, behavior: "instant" });
      } else if (wasProject.current) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
    }
    wasProject.current = isProject;
  }, [isProject, slug]);

  const list = github.projects;
  const index = list.findIndex((p) => projectSlug(p) === slug);

  return (
    <>
      <a className="skip-link" href={isProject ? "#project-content" : "#about"}>
        {t("skip")}
      </a>
      <Header sections={SECTIONS} activeId={isProject ? null : activeId} />
      {!isProject && <SideNav sections={SECTIONS} activeId={activeId} />}

      {isProject ? (
        <ProjectPage
          project={list[index]}
          prev={index > 0 ? list[index - 1] : undefined}
          next={index >= 0 && index < list.length - 1 ? list[index + 1] : undefined}
          status={github.status}
        />
      ) : (
        <main id="top" tabIndex={-1}>
          <Hero />
          <About />
          <MissionLog />
          <Skills />
          <Projects projects={github.projects} status={github.status} error={github.error} retry={github.retry} />
          <Contact />
        </main>
      )}

      <Footer sections={SECTIONS} />
      <FloatingActions />
    </>
  );
}
