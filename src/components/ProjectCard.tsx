import { memo } from "react";
import type { Project } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import { timeAgo } from "../lib/github";
import { projectHref } from "../lib/projects";

// One row of the projects list: logo, name and description, tech tags and links
export const ProjectCard = memo(function ProjectCard({ project: p }: { project: Project }) {
  const { t, l, locale } = useI18n();
  const description = l(p.description) || t("card.noDescription");

  return (
    <article className={`project-card${p.featured ? " project-card--featured" : ""}`}>
      <span className={`project-icon${p.logo ? " project-icon--logo" : ""}`}>
        {p.logo ? <img src={p.logo} alt="" width={30} height={30} /> : <i className={p.icon} aria-hidden="true" />}
      </span>

      <div className="project-main">
        <h3>
          {/* The title link stretches over the whole row (see .stretched-link) and opens the project's page */}
          <a className="stretched-link" href={projectHref(p)}>
            {p.title}
          </a>
          {p.featured && <span className="tag tag--accent">{t("card.featured")}</span>}
        </h3>
        <p className="project-desc">{description}</p>

        <div className="project-meta">
          {p.year && (
            <span className="tag tag--year" title={t("card.academicYear", { year: p.year })}>
              {p.year}
            </span>
          )}
          {p.language && (
            <span>
              <span className="lang-dot" aria-hidden="true" />
              {p.language}
            </span>
          )}
          {!!p.stars && (
            <span className="stars">
              <i className="fa-solid fa-star" aria-hidden="true" /> {p.stars}
            </span>
          )}
          {p.badges?.map((b) => (
            <span key={b} className="tag">
              <i className={b === "Fork" ? "fa-solid fa-code-fork" : "fa-solid fa-box-archive"} aria-hidden="true" />{" "}
              {t(`badge.${b}`)}
            </span>
          ))}
          {p.updatedAt && <span className="updated">{t("card.updated", { time: timeAgo(p.updatedAt, locale) })}</span>}
        </div>
      </div>

      {p.tech.length > 0 && (
        <ul className="project-tech">
          {p.tech.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      )}

      <div className="project-links">
        {p.github && (
          <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={t("card.onGithub", { title: p.title })}>
            <i className="fa-brands fa-github" aria-hidden="true" />
          </a>
        )}
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={t("card.liveSite", { title: p.title })}>
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
});
