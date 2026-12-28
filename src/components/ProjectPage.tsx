import { useEffect, type ReactNode } from "react";
import { LOGOS } from "../data/logos";
import type { Project } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import { FULL_NAME } from "../data/content";
import { projectHref } from "../lib/projects";
import type { LoadStatus } from "../hooks/useGithubProjects";

interface ProjectPageProps {
  /** undefined: no project with that address (yet) */
  project?: Project;
  /** Neighbours in the projects list */
  prev?: Project;
  next?: Project;
  status: LoadStatus;
}

interface Fact {
  label: string;
  value: ReactNode;
}

const repoName = (repo: string) => repo.split("/").pop() ?? repo;

function ProjectIcon({ p }: { p: Project }) {
  return (
    <span className={`project-icon project-icon--lg${p.logo ? " project-icon--logo" : ""}`}>
      {p.logo ? <img src={p.logo} alt="" width={56} height={56} /> : <i className={p.icon} aria-hidden="true" />}
    </span>
  );
}

// A project's own page: what it is, what it's made of, how it fits together and what came out of it.
// Sections without content are left out.
export function ProjectPage({ project: p, prev, next, status }: ProjectPageProps) {
  const { t, l, lang } = useI18n();

  // The tab title follows the project. It waits a tick so it lands after the language provider's own update.
  useEffect(() => {
    if (!p) return;
    const id = setTimeout(() => (document.title = `${p.title} — ${FULL_NAME}`), 0);
    return () => clearTimeout(id);
  }, [p, lang]);

  if (!p) {
    const loading = status === "loading";
    return (
      <main id="project-content" tabIndex={-1} className="project-page">
        <div className="container project-missing">
          <a className="project-back" href="#projects">
            ← {t("project.back")}
          </a>
          <h1>{loading ? t("project.loading") : t("project.notFound")}</h1>
          {!loading && <p>{t("project.notFoundText")}</p>}
        </div>
      </main>
    );
  }

  const d = p.details;
  const repo = p.repo ? repoName(p.repo) : undefined;
  const facts = ([
    { label: t("project.category"), value: t(`category.${p.category}`) },
    p.year ? { label: t("project.year"), value: p.year } : null,
    d?.team ? { label: t("project.team"), value: l(d.team) } : null,
    repo
      ? {
          label: t("project.repo"),
          value: p.github ? (
            <a href={p.github} target="_blank" rel="noopener noreferrer">
              {repo}
            </a>
          ) : (
            repo
          ),
        }
      : null,
    p.demo || p.github
      ? {
          label: t("project.links"),
          value: (
            <>
              {p.demo && (
                <a href={p.demo} target="_blank" rel="noopener noreferrer">
                  {t("project.liveSite")}
                </a>
              )}
              {p.demo && p.github && " · "}
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
            </>
          ),
        }
      : null,
  ] as (Fact | null)[]).filter((f): f is Fact => !!f);

  const subtitle = d?.subtitle ? l(d.subtitle) : "";

  return (
    <main id="project-content" tabIndex={-1} className="project-page">
      <div className="container project-top">
        <nav className="breadcrumb" aria-label={t("project.breadcrumb")}>
          <a href="#projects">← {t("project.back")}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{p.title}</span>
        </nav>

        <header className="project-head">
          <ProjectIcon p={p} />
          <div className="project-head-text">
            <div className="project-tags">
              {p.featured && <span className="tag tag--accent">{t("card.featured")}</span>}
              <span className="tag">{t(`category.${p.category}`)}</span>
              {p.year && (
                <span className="tag tag--year" title={t("card.academicYear", { year: p.year })}>
                  {p.year}
                </span>
              )}
            </div>
            <h1>{p.title}</h1>
            {subtitle && <p className="project-subtitle">{subtitle}</p>}
          </div>
          <div className="project-actions">
            {p.demo && (
              <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer">
                {t("project.openLive")}
              </a>
            )}
            {p.github && (
              <a className="btn btn-ghost" href={p.github} target="_blank" rel="noopener noreferrer">
                {t("project.viewGithub")}
              </a>
            )}
          </div>
        </header>

        {d?.preview && p.demo && (
          <div className="preview">
            <div className="preview-bar">
              <span className="preview-dots" aria-hidden="true">
                <i /> <i /> <i />
              </span>
              <span className="preview-url">{p.demo.replace(/^https?:\/\//, "")}</span>
              <a className="preview-open" href={p.demo} target="_blank" rel="noopener noreferrer">
                {t("project.open")}
              </a>
            </div>
            <iframe src={p.demo} title={`${t("project.livePreview")}: ${p.title}`} loading="lazy" />
          </div>
        )}
      </div>

      <section className="section container section--split" aria-labelledby="overview-title">
        <div className="section-head">
          <h2 className="section-title" id="overview-title">
            {t("project.overview")}
          </h2>
        </div>
        <div className="project-overview">
          <p className="project-lead">{l(p.description) || t("card.noDescription")}</p>
          {d?.problem && (
            <div className="note-block">
              <h3>{t("project.problem")}</h3>
              <p>{l(d.problem)}</p>
            </div>
          )}
          {d?.role && (
            <div className="note-block">
              <h3>{t("project.role")}</h3>
              <p>{l(d.role)}</p>
            </div>
          )}
          <dl className="project-facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {p.tech.length > 0 && (
        <section className="band" aria-labelledby="tech-title">
          <div className="section container">
            <h2 className="section-title" id="tech-title">
              {t("project.tech")}
            </h2>
            <ul className="tech-cards">
              {p.tech.map((tech) => {
                const role = d?.techRoles?.[tech];
                return (
                  <li key={tech}>
                    {tech in LOGOS ? (
                      <img src={`/logos/${LOGOS[tech as keyof typeof LOGOS]}.svg`} alt="" width={40} height={40} loading="lazy" />
                    ) : (
                      <span className="tech-fallback" aria-hidden="true">
                        <i className="fa-solid fa-code" />
                      </span>
                    )}
                    <div>
                      <strong>{tech}</strong>
                      {role && <span>{l(role)}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {d?.architecture && d.architecture.length > 0 && (
        <section className="section container" aria-labelledby="arch-title">
          <h2 className="section-title" id="arch-title">
            {t("project.architecture")}
          </h2>
          <ol className="flow">
            {d.architecture.map((step) => (
              <li key={step.name} className={`flow-step${step.main ? " flow-step--main invert" : ""}`}>
                <strong>{step.name}</strong>
                {step.note && <span>{l(step.note)}</span>}
              </li>
            ))}
          </ol>
          {d.architectureNote && <p className="flow-note">{l(d.architectureNote)}</p>}
        </section>
      )}

      {((d?.highlights?.length ?? 0) > 0 || (d?.screenshots?.length ?? 0) > 0) && (
        <section className="section container project-gallery" aria-labelledby="highlights-title">
          {d?.highlights && d.highlights.length > 0 && (
            <>
              <h2 className="section-title" id="highlights-title">
                {t("project.highlights")}
              </h2>
              <ul className="highlights">
                {d.highlights.map((h) => (
                  <li key={l(h.title)}>
                    <h3>{l(h.title)}</h3>
                    <p>{l(h.text)}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {d?.screenshots && d.screenshots.length > 0 && (
            <>
              <h2 className="section-title" id="screenshots-title">
                {t("project.screenshots")}
              </h2>
              <ul className="screenshots">
                {d.screenshots.map((src, i) => (
                  <li key={src}>
                    <img src={src} alt={t("project.screenshot", { title: p.title, n: i + 1 })} loading="lazy" />
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {d?.learned && d.learned.length > 0 && (
        <section className="invert learned" aria-labelledby="learned-title">
          <div className="section container section--split">
            <div className="section-head">
              <h2 className="section-title" id="learned-title">
                {t("project.learned")}
              </h2>
            </div>
            <div className="learned-list">
              {d.learned.map((item) => (
                <div key={l(item.title)} className="note-block">
                  <h3>{l(item.title)}</h3>
                  <p>{l(item.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(prev || next) && (
        <nav className="container project-pager" aria-label={t("project.pager")}>
          {prev ? (
            <a className="pager-prev" href={projectHref(prev)}>
              <span>{t("project.prev")}</span>
              <strong>{prev.title}</strong>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="pager-next" href={projectHref(next)}>
              <span>{t("project.next")}</span>
              <strong>{next.title}</strong>
            </a>
          ) : (
            <span />
          )}
        </nav>
      )}
    </main>
  );
}
