import { Link } from "../components/Link";
import { FULL_NAME, home, PHOTO } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import { projectHref, projectTransition } from "../lib/projects";

export function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <AboutTeaser />
    </>
  );
}

function Hero() {
  const { t, l } = useI18n();
  return (
    <section className="hero">
      <h1 className="name">
        {FULL_NAME.split(" ").map((word) => (
          // The trailing space keeps the two lines apart when read aloud or copied
          <span key={word}>{word} </span>
        ))}
      </h1>
      <div className="hero-intro">
        <div>
          <p className="headline">{l(home.headline)}</p>
          <p className="body muted">{l(home.lead)}</p>
        </div>
        <div className="availability">
          <p>{l(home.availability)}</p>
          <div className="actions">
            <Link className="button solid" href="/work">
              {t("home.seeWork")}
            </Link>
            <Link className="button" href="/contact">
              {t("home.getInTouch")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  const { t, l } = useI18n();
  const { modo, panel, gameon } = home;
  return (
    <section className="section" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 className="title" id="work-title">
          {t("home.selected")}
        </h2>
        <Link className="text-link" href="/work">
          {t("home.seeAll")}
        </Link>
      </div>

      <div className="work-grid">
        <article className="card ink wide">
          <p className="meta">{l(modo.meta)}</p>
          <h3 style={projectTransition(modo)}>{modo.title}</h3>
          <p className="body">{l(modo.text)}</p>
          <p className="meta">{modo.tech}</p>
          <ul className="layers">
            {modo.layers.map(({ name, note }) => (
              <li key={name}>
                <strong>{name}</strong>
                <span className="meta">{l(note)}</span>
              </li>
            ))}
          </ul>
          <Link className="text-link" href={projectHref(modo)}>
            {t("home.read", { title: modo.title })}
          </Link>
        </article>

        <article className="card accent">
          <p className="meta">{l(panel.meta)}</p>
          <h3 style={projectTransition(panel)}>{l(panel.name)}</h3>
          <p className="body">{l(panel.text)}</p>
          <p className="meta">{panel.tech}</p>
          <p className="grade">
            <strong>{panel.grade}</strong> <span>{t("home.finalGrade")}</span>
          </p>
          <Link className="text-link" href={projectHref(panel)}>
            {t("home.read", { title: l(panel.name) })}
          </Link>
        </article>

        <article className="card panel">
          <p className="meta">{l(gameon.meta)}</p>
          <h3 style={projectTransition(gameon)}>{gameon.title}</h3>
          <p className="body">{l(gameon.text)}</p>
          <p className="meta">{gameon.tech}</p>
          <ul className="built">
            {gameon.built.map((item) => (
              <li key={item.en}>{l(item)}</li>
            ))}
          </ul>
          <Link className="text-link" href={projectHref(gameon)}>
            {t("home.read", { title: gameon.title })}
          </Link>
        </article>
      </div>
    </section>
  );
}

function AboutTeaser() {
  const { t, l } = useI18n();
  return (
    <section className="section about-teaser" aria-labelledby="about-title">
      <img src={PHOTO} alt={FULL_NAME} width={400} height={400} loading="lazy" />
      <div>
        <h2 className="title" id="about-title">
          {t("title.about")}
        </h2>
        <p className="about-lead">{l(home.about.lead)}</p>
        <p className="body muted">{l(home.about.text)}</p>
        <p className="languages">{l(home.about.languages)}</p>
        <Link className="text-link" href="/about">
          {t("home.moreAbout")}
        </Link>
      </div>
    </section>
  );
}
