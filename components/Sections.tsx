import Link from "next/link";
import Pic from "./Pic";
import { Mask, Reveal } from "./Reveal";
import CvPreview from "./CvPreview";
import { LinkedInIcon } from "./Nav";
import Works, { type WorkItem } from "./Works";
import { CATEGORIES, FEATURED_SLUGS, PROJECTS, categoryLabel, getProject, imageInfo } from "@/content/projects";
import {
  COMPETENCIES, COORDINATION, EDUCATION, EXPERIENCE, EXPOSURE, LANGUAGES, PROFILE, SOFTWARE,
} from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ HERO */
export function Hero() {
  const sky = getProject("skywave")!;
  return (
    <section id="home" className="hero">
      <div className="gridlines" aria-hidden="true">{Array.from({ length: 13 }).map((_, i) => <i key={i} />)}</div>
      <div className="wrap">
        <div className="grid12 hero__grid">
          <div className="hero__copy">
            <p className="hero__desig">{PROFILE.designation}</p>
            <h1 className="h1 hero__name">Kadeeja<br />KA</h1>
            <p className="lead">{PROFILE.heroStatement}</p>
            <div className="hero__ctas">
              <a href="#works" className="btn btn--solid">Explore selected works <span className="arr">→</span></a>
              <a href={PROFILE.cvPdf} download className="btn btn--line">Download CV <span className="arr">↓</span></a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="iconbtn" aria-label="LinkedIn profile (opens in a new tab)"><LinkedInIcon /></a>
            </div>
            <span className="scrollcue"><i aria-hidden /> Scroll</span>
          </div>
          <figure className="hero__fig">
            <div className="ruler" aria-hidden="true"><span>01</span><span>02</span><span>03</span><span>04</span><span>05</span></div>
            <Mask className="hero__img">
              <Pic slug="skywave" stem={sky.cover} alt="Skywave highrise apartment, aerial night render" sizes="(min-width: 900px) 58vw, 94vw" priority />
            </Mask>
            <span className="crosshair" style={{ right: -11, bottom: 46 }} aria-hidden />
            <figcaption className="figmeta">
              <span className="cap"><b>01</b>Skywave — Highrise Apartment</span>
              <span className="cap">Pantheerankavu, Calicut</span>
            </figcaption>
          </figure>
        </div>
        <dl className="facts">
          <div><dt>Experience</dt><dd>3+ years</dd></div>
          <div><dt>Selected projects</dt><dd>{pad(PROJECTS.length)}</dd></div>
          <div><dt>Registered</dt><dd>COA · India</dd></div>
          <div><dt>Based in</dt><dd>{PROFILE.location}</dd></div>
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- FEATURED */
export function Featured() {
  const f = FEATURED_SLUGS.map((s) => getProject(s)!);
  const kind = ["a", "b", "c", "d"];
  const second: Record<string, { stem: string; alt: string } | undefined> = {
    "hill-view-heaven": { stem: "06-street-render", alt: "Hill View Heaven villa and street views" },
    "aestra-skin-care-centre": { stem: "04-section-aa", alt: "Aestra Skin Care Centre, section AA" },
  };
  return (
    <section className="section" id="featured" aria-labelledby="featured-h">
      <div className="wrap">
        <header className="shead">
          <p className="eyebrow"><span className="no">00</span> Featured</p>
          <h2 id="featured-h" className="h2">Four projects, four ways of thinking about space.</h2>
        </header>
        {f.map((p, i) => {
          const k = kind[i];
          const s2 = second[p.slug];
          return (
            <article key={p.slug} className={`feat feat--${k}`}>
              <Reveal className="feat__txt">
                <div className="feat__num" aria-hidden>{p.number}</div>
                <div className="feat__meta">
                  {p.categories.map((c) => <span key={c} className="tag">{categoryLabel(c)}</span>)}
                </div>
                <h3 className="h3">{p.title} <span style={{ color: "var(--grey-700)", fontWeight: 400 }}>— {p.subtitle}</span></h3>
                <p className="body">{p.summary}</p>
                {p.location && <p className="cap">{p.location}</p>}
                <Link href={`/projects/${p.slug}`} className="work__more ulink" style={{ alignSelf: "flex-start" }}>View project <span className="arr red">→</span></Link>
              </Reveal>
              <Link href={`/projects/${p.slug}`} className="feat__img zoomable" aria-label={`${p.title} — view project`}>
                <span className="tick num">{p.number}</span>
                <Mask>
                  <Pic slug={p.slug} stem={p.cover} alt={`${p.title} — ${p.subtitle}`} sizes="(min-width: 900px) 62vw, 94vw" style={{ objectPosition: p.coverPosition }} />
                </Mask>
              </Link>
              {s2 && (
                <Link href={`/projects/${p.slug}`} className="feat__img2 zoomable" tabIndex={-1} aria-hidden="true">
                  <Mask delay={150}>
                    <Pic slug={p.slug} stem={s2.stem} alt={s2.alt} sizes="(min-width: 900px) 28vw, 94vw" style={{ objectFit: k === "c" ? "contain" : "contain" }} />
                  </Mask>
                </Link>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- ABOUT */
export function About() {
  return (
    <section id="about" className="section section--off" aria-labelledby="about-h">
      <div className="wrap">
        <header className="shead">
          <p className="eyebrow"><span className="no">01</span> About</p>
          <h2 id="about-h" className="h2">Design thinking, technical knowledge and site-level execution.</h2>
        </header>
        <div className="grid12 about">
          <Reveal className="about__fig">
            <Mask>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/about/portrait.webp" alt="Portrait of Kadeeja KA" width={625} height={745} loading="lazy" decoding="async" />
            </Mask>
            <p className="cap" style={{ marginTop: 10 }}>Kadeeja KA — Architect</p>
          </Reveal>
          <div className="about__body">
            <Reveal><p className="about__quote">“I see architecture as a dialogue between <em>space</em>, <em>light</em> and <em>emotions</em>.”</p></Reveal>
            <Reveal delay={80}>{PROFILE.summary.map((t, i) => <p key={i} className="body" style={{ marginBottom: 14 }}>{t}</p>)}</Reveal>
            <Reveal delay={120}>
              <dl className="defs">
                <div><dt>Education</dt>{EDUCATION.map((e) => <dd key={e.title}>{e.title}<small>{e.place} · {e.period}</small></dd>)}</div>
                <div><dt>Registration</dt><dd>Council of Architecture, India<small>Regn. No. CA/2023/164396</small></dd></div>
                <div><dt>Practice areas</dt><dd>Residential · High-rise · Commercial · Institutional · Healthcare · Exhibition · Interior</dd></div>
                <div><dt>Languages</dt><dd>{LANGUAGES.map((l) => l.name + (l.note ? ` (${l.note})` : "")).join(" · ")}</dd></div>
              </dl>
            </Reveal>
            <Reveal delay={140}>
              <ul className="tags" aria-label="Exposure">{EXPOSURE.map((e) => <li key={e}>{e}</li>)}</ul>
            </Reveal>
            <Reveal delay={160} className="hero__ctas">
              <a href={PROFILE.cvPdf} download className="btn btn--solid">Download CV <span className="arr">↓</span></a>
              <CvPreview href={PROFILE.cvPdf} label="Preview CV" className="ulink" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- WORKS */
export function WorksSection() {
  const items: WorkItem[] = PROJECTS.map((p) => {
    const c = imageInfo(p.slug, p.cover);
    return {
      slug: p.slug, number: p.number, title: p.title, subtitle: p.subtitle,
      categories: p.categories, categoryLabels: p.categories.map(categoryLabel),
      location: p.location, summary: p.summary,
      role: p.role?.lines[0],
      cover: { src: c.src, srcSet: c.srcSet, w: c.w, h: c.h, position: p.coverPosition },
    };
  });
  const cats = CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: PROJECTS.filter((p) => p.categories.includes(c.id)).length })).filter((c) => c.count > 0);
  return (
    <section id="works" className="section" aria-labelledby="works-h">
      <div className="wrap">
        <header className="shead">
          <p className="eyebrow"><span className="no">02</span> Selected works</p>
          <h2 id="works-h" className="h2">Eight projects across housing, institutions, healthcare, exhibition and interiors.</h2>
        </header>
        <Works items={items} cats={cats} />
      </div>
    </section>
  );
}

/* ----------------------------------------------------------- EXPERIENCE */
export function Experience() {
  return (
    <section id="experience" className="section section--off" aria-labelledby="exp-h">
      <div className="wrap">
        <header className="shead">
          <p className="eyebrow"><span className="no">03</span> Experience</p>
          <h2 id="exp-h" className="h2">From site coordination and documentation to project architect.</h2>
        </header>
        <ol className="tl">
          {EXPERIENCE.map((e, i) => (
            <li key={e.firm} className="tl__item">
              <span className="tl__dot" aria-hidden />
              <Reveal className="tl__when"><div className="n">{pad(i + 1)}</div><div className="p">{e.period}</div></Reveal>
              <Reveal className="tl__what" delay={60}>
                <h3 className="tl__role">{e.role}</h3>
                <p className="tl__firm"><b>{e.firm}</b> — {e.place}</p>
                <ul className="tl__pts">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="trio">
          <div><h3>Education</h3><ul>{EDUCATION.map((e) => <li key={e.title}>{e.title}<small>{e.place} · {e.period}</small></li>)}</ul></div>
          <div><h3>Exposure</h3><ul>{EXPOSURE.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div><h3>Languages</h3><ul>{LANGUAGES.map((l) => <li key={l.name}>{l.name}{l.note && <small>{l.note}</small>}</li>)}</ul></div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- SKILLS */
export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-h">
      <div className="wrap">
        <header className="shead">
          <p className="eyebrow"><span className="no">04</span> Skills &amp; software</p>
          <h2 id="skills-h" className="h2">Concept to construction documentation, coordinated across disciplines.</h2>
        </header>
        <div className="skills">
          <Reveal className="skills__col">
            <h3><span className="n">A</span> Architectural competencies</h3>
            <ul>{COMPETENCIES.map((s, i) => <li key={s}><i>{pad(i + 1)}</i>{s}</li>)}</ul>
          </Reveal>
          <Reveal className="skills__col" delay={90}>
            <h3><span className="n">B</span> Technical coordination</h3>
            <ul>{COORDINATION.map((s, i) => <li key={s}><i>{pad(i + 1)}</i>{s}</li>)}</ul>
          </Reveal>
          <Reveal className="skills__col" delay={180}>
            <h3><span className="n">C</span> Software</h3>
            <ul className="swgrid">
              {SOFTWARE.map((s, i) => (
                <li key={s.name} className={s.name.startsWith("AI-") ? "wide" : ""}>
                  {s.name}{s.note && <small>{s.note}</small>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- CONTACT */
export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-h">
      <div className="wrap">
        <p className="eyebrow" style={{ marginBottom: 36 }}><span className="no">05</span> Contact</p>
        <Reveal><h2 id="contact-h" className="contact__big">Interested in contributing to thoughtful architectural projects and <em>collaborative design environments.</em></h2></Reveal>
        <dl className="clist">
          <div><dt>Email</dt><dd><a className="ulink" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
          <div><dt>LinkedIn</dt><dd><a className="ulink" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">Kadeeja K.A. ↗</a></dd></div>
          <div><dt>Location</dt><dd>{PROFILE.location}</dd></div>
          <div><dt>Curriculum vitae</dt><dd><a className="ulink" href={PROFILE.cvPdf} download>Download PDF ↓</a> &nbsp;·&nbsp; <CvPreview href={PROFILE.cvPdf} label="Preview" /></dd></div>
        </dl>
        <div className="contact__cta">
          <a className="btn btn--solid" href={`mailto:${PROFILE.email}`}>Email Kadeeja <span className="arr">→</span></a>
          <a className="btn btn--line" href={PROFILE.cvPdf} download>Download CV <span className="arr">↓</span></a>
          <a className="iconbtn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><LinkedInIcon /></a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <span>© {new Date().getFullYear()} Kadeeja KA — Architect</span>
        <a className="ulink" href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
