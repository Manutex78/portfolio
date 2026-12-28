import { about, CV_URL, FULL_NAME, missions, PHOTO, skills } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";

export function About() {
  return (
    <>
      <Intro />
      <Skills />
      <Experience />
    </>
  );
}

function Intro() {
  const { t, l } = useI18n();
  return (
    <section className="section about">
      <h1 className="page-title">{t("title.about")}</h1>
      <div className="about-teaser">
        {/* Not lazy: it's on screen from the start, so waiting would only show it later */}
        <img src={PHOTO} alt={FULL_NAME} width={400} height={400} />
        <div>
          <p className="about-lead">{l(about.lead)}</p>
          {about.text.map((paragraph) => (
            <p key={paragraph.en} className="body muted">
              {l(paragraph)}
            </p>
          ))}
          {CV_URL && (
            <a className="button accent" href={l(CV_URL)} target="_blank" rel="noopener noreferrer">
              {t("header.cv")}
            </a>
          )}
        </div>
      </div>
      <dl className="facts">
        {about.facts.map(({ label, value }) => (
          <div key={label.en}>
            <dt>{l(label)}</dt>
            <dd>{l(value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Skills() {
  const { t, l, locale } = useI18n();
  const list = new Intl.ListFormat(locale, { type: "conjunction" });
  return (
    <section className="section bleed ink" aria-labelledby="skills-title">
      <h2 className="title" id="skills-title">
        {t("skills.title")}
      </h2>
      <ul className="ledger skills">
        {skills.map(({ title, items, usedIn }) => (
          <li key={items.join()}>
            <h3>{l(title)}</h3>
            <div>
              <p className="skill-items">{items.join(", ")}</p>
              {usedIn && <p className="meta">{t("skills.usedIn", { projects: list.format(usedIn.map(l)) })}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Experience() {
  const { t, l } = useI18n();
  return (
    <section className="section" aria-labelledby="experience-title">
      <h2 className="title" id="experience-title">
        {t("journey.title")}
      </h2>
      <ol className="ledger experience">
        {missions.map(({ start, end, title, org, description }) => (
          <li key={title.en}>
            <p className="period">{end ? t("journey.period", { start, end }) : t("journey.since", { start })}</p>
            <div>
              <h3>{l(title)}</h3>
              <p className="org">{l(org)}</p>
            </div>
            <p className="muted">{l(description)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
