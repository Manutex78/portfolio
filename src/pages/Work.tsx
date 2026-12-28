import { useState } from "react";
import { Link } from "../components/Link";
import { curatedProjects, GITHUB_USER, type Category, type Project } from "../data/content";
import { useGithubProjects } from "../hooks/useGithubProjects";
import { useI18n } from "../i18n/LanguageContext";
import { projectHref, projectName, projectTransition } from "../lib/projects";

export function Work() {
  const { t } = useI18n();
  // If GitHub can't be reached this is still the full hand-written list, so there's no error to show
  const { projects } = useGithubProjects(GITHUB_USER, curatedProjects);
  const [filter, setFilter] = useState<Category | "all">("all");

  const counts = new Map<Category | "all", number>([["all", projects.length]]);
  for (const { category } of projects) counts.set(category, (counts.get(category) ?? 0) + 1);
  const visible = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <section className="section work">
      <h1 className="page-title">{t("title.work")}</h1>
      <p className="page-lead">{t("work.lead", { n: projects.length })}</p>

      <div className="filters" role="group" aria-label={t("projects.filterLabel")}>
        {[...counts].map(([category, count]) => (
          <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {t(`category.${category}`)} {count}
          </button>
        ))}
      </div>

      <ul>
        {visible.map((p) => (
          <ProjectRow key={p.repo ?? p.title} project={p} />
        ))}
      </ul>
    </section>
  );
}

function ProjectRow({ project: p }: { project: Project }) {
  const { t, l } = useI18n();
  const name = l(projectName(p));
  return (
    <li className="project-row">
      <div>
        <h2 style={projectTransition(p)}>{name}</h2>
        <p className="meta">{[t(`category.${p.category}`), p.year].filter(Boolean).join(", ")}</p>
      </div>
      <div>
        <p className="body">{l(p.description) || t("card.noDescription")}</p>
        <p className="meta">{p.tech.join(", ")}</p>
        <Link className="text-link" href={projectHref(p)}>
          {t("home.read", { title: name })}
        </Link>
      </div>
    </li>
  );
}
