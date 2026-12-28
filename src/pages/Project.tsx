import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Link } from "../components/Link";
import { curatedProjects, FULL_NAME, GITHUB_USER, type Project as ProjectData } from "../data/content";
import { useGithubProjects } from "../hooks/useGithubProjects";
import { useI18n } from "../i18n/LanguageContext";
import type { Text } from "../i18n/types";
import { projectHref, projectName, projectSlug, projectTransition } from "../lib/projects";

export function Project({ slug }: { slug: string }) {
  const { t, l } = useI18n();
  const { projects, status } = useGithubProjects(GITHUB_USER, curatedProjects);
  const index = projects.findIndex((p) => projectSlug(p) === slug);
  const project = projects[index];

  // A repo that only exists on GitHub is unknown until the list has loaded
  const heading = project ? l(projectName(project)) : t(status === "loading" ? "project.loading" : "project.notFound");

  useEffect(() => {
    document.title = `${heading} | ${FULL_NAME}`;
  }, [heading]);

  if (!project) {
    return (
      <section className="section">
        <h1 className="title">{heading}</h1>
        {status !== "loading" && <p className="body">{t("project.notFoundText")}</p>}
        <Link className="text-link" href="/work">
          {t("project.back")}
        </Link>
      </section>
    );
  }

  const { details: d, tech } = project;
  const next = projects[(index + 1) % projects.length];

  return (
    <article>
      <ProjectHeader project={project} name={heading} />

      {d?.problem ? (
        <Section title={t("project.problem")}>
          <p className="lead">{l(d.problem)}</p>
        </Section>
      ) : (
        <Section title={t("project.overview")}>
          <p className="lead">{l(project.description) || t("card.noDescription")}</p>
        </Section>
      )}

      {(d?.parts || d?.role) && (
        <Section title={t("project.role")}>
          {d.parts ? <Items items={d.parts} ruled /> : <p className="lead">{l(d.role!)}</p>}
        </Section>
      )}

      {d?.architecture ? (
        <Section title={t("project.architecture")}>
          <ul className="stack">
            {d.architecture.map(({ name, note }) => (
              <li key={name}>
                <strong>{name}</strong>
                {note && <span className="muted">{l(note)}</span>}
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        tech.length > 0 && (
          <Section title={t("project.tech")}>
            <p className="lead">{tech.join(", ")}</p>
          </Section>
        )
      )}

      {d?.learned && (
        <Section title={t("project.learned")} className="bleed panel">
          <Items items={d.learned} />
        </Section>
      )}

      <nav className="section next-project" aria-label={t("project.pager")}>
        <Link href={projectHref(next)}>
          <span>{t("project.next")}</span>
          <strong style={projectTransition(next)}>{l(projectName(next))}</strong>
        </Link>
      </nav>
    </article>
  );
}

function ProjectHeader({ project: p, name }: { project: ProjectData; name: string }) {
  const { t, l } = useI18n();
  const longestWord = Math.max(...name.split(" ").map((word) => word.length));
  return (
    <header className="bleed project-header">
      <Link className="text-link" href="/work">
        {t("project.back")}
      </Link>
      {/* The CSS shrinks the title until its longest word fits on one line */}
      <h1 style={{ ...projectTransition(p), "--letters": longestWord } as CSSProperties}>{name}</h1>
      {p.details?.subtitle && <p className="project-subtitle">{l(p.details.subtitle)}</p>}
      <dl className="facts">
        {p.year && <Fact label={t("project.year")}>{p.year}</Fact>}
        {p.details?.team && <Fact label={t("project.team")}>{l(p.details.team)}</Fact>}
        <Fact label={t("project.category")}>{t(`category.${p.category}`)}</Fact>
        {p.github && (
          <Fact label={t("project.repo")}>
            <a href={p.github} target="_blank" rel="noopener noreferrer">{t("card.onGithub", { title: p.github.replace("https://github.com/", "") })}</a>
          </Fact>
        )}
        {p.demo && (
          <Fact label={t("project.liveSite")}>
            <a href={p.demo} target="_blank" rel="noopener noreferrer">{p.demo.replace(/^https?:\/\/|\/$/g, "")}</a>
          </Fact>
        )}
      </dl>
    </header>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Section({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <section className={`section split ${className}`}>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Items({ items, ruled }: { items: { title: Text; text: Text }[]; ruled?: boolean }) {
  const { l } = useI18n();
  return (
    <ul className={ruled ? "items ruled" : "items"}>
      {items.map((item) => (
        <li key={l(item.title)}>
          <h3>{l(item.title)}</h3>
          <p>{l(item.text)}</p>
        </li>
      ))}
    </ul>
  );
}
