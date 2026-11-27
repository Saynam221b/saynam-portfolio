import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMoon, FiSun, FiDownload, FiExternalLink } from 'react-icons/fi';
import MetroMap, { Bullet } from './components/MetroMap';
import {
  person, lines, experience, project, skillIndex, practices, certifications, education,
} from './data/profile';

const THEME_KEY = 'portfolio-theme';
const lineById = Object.fromEntries(lines.map(l => [l.id, l]));

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage blocked: follow the system */ }
    return null;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme) {
      root.setAttribute('data-theme', theme);
      try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
    } else {
      root.removeAttribute('data-theme');
    }
  }, [theme]);

  const isDark =
    theme === 'dark' ||
    (theme === null && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  return [isDark, () => setTheme(isDark ? 'light' : 'dark')];
}

function Header() {
  const [isDark, toggle] = useTheme();
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="#top">{person.name}</a>
        <nav aria-label="Sections">
          <a href="#map">Map</a>
          <a href="#work">Work</a>
          <a href="#dexflow">DexFlow</a>
          <a href="#index">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggle}
          aria-label={isDark ? 'Switch to day map' : 'Switch to night map'}
          title={isDark ? 'Day map' : 'Night map'}
        >
          {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="wrap">
        <div className="hero-top">
          <div className="hero-copy">
            <h1 id="hero-name">{person.name}</h1>
            <p className="hero-role">{person.role}, {person.location}</p>
            <ul className="hero-facts">
              {person.facts.map(f => <li key={f}>{f}</li>)}
            </ul>
            <p className="hero-intro">{person.intro}</p>
            <div className="hero-actions">
              <a className="pill pill-solid" href={person.resume} download={person.resumeName}>
                <FiDownload aria-hidden="true" /> Download resume
              </a>
              <a className="pill" href={`mailto:${person.email}`}>
                <FiMail aria-hidden="true" /> Email me
              </a>
            </div>
          </div>
          {person.photo && (
            <div className="hero-photo">
              <img src={person.photo} alt={`Portrait of ${person.name}`} width="760" height="760" />
            </div>
          )}
        </div>
        <div id="map">
          <MetroMap />
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title">What runs on each line</h2>
        <div className="work-grid">
          <aside className="career">
            <h3>{experience.company}</h3>
            <p className="muted">{experience.where}</p>
            <ol className="career-strip" aria-label="Roles, most recent first">
              {experience.roles.map(r => (
                <li key={r.title}>
                  <span className="career-title">{r.title}</span>
                  <span className="muted">{r.dates}</span>
                </li>
              ))}
            </ol>
          </aside>
          <div className="line-guides">
            {experience.projects.map(p => {
              const line = lineById[p.line];
              return (
                <article className={`line-guide line-guide-${p.line}`} key={p.line}>
                  <header>
                    <Bullet id={p.line} size="lg" />
                    <div>
                      <h3>{line.project}</h3>
                      <p className="line-guide-meta">{line.name}. {p.stack.join(', ')}</p>
                    </div>
                  </header>
                  <ul>
                    {p.points.map(pt => <li key={pt}>{pt}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function DexFlow() {
  return (
    <section className="section" id="dexflow" aria-labelledby="dexflow-title">
      <div className="wrap dexflow">
        <div className="dexflow-copy">
          <h2 id="dexflow-title"><span className="bullet bullet-lg bullet-D" aria-hidden="true">D</span> {project.name}, my side project</h2>
          <p className="dexflow-summary">{project.summary}</p>
          <ul>
            {project.points.map(pt => <li key={pt}>{pt}</li>)}
          </ul>
          <p className="muted small">{project.stack.join(', ')}</p>
          <div className="row-actions">
            <a className="pill pill-solid" href={project.live} target="_blank" rel="noopener noreferrer">
              <FiExternalLink aria-hidden="true" /> Try DexFlow
            </a>
            <a className="pill" href={project.source} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" /> Source code
            </a>
          </div>
        </div>
        <figure className="dexflow-diagram" aria-label="Illustration: DexFlow turns a query into a lineage graph">
          <svg viewBox="0 0 420 300" aria-hidden="true">
            <path d="M60 60 H160 L220 120" className="d-track" />
            <path d="M60 180 H160 L220 120" className="d-track" />
            <path d="M220 120 H300 L360 180 V240" className="d-track" />
            <circle cx="60" cy="60" r="10" className="d-stop" />
            <circle cx="60" cy="180" r="10" className="d-stop" />
            <circle cx="220" cy="120" r="14" className="d-interchange" />
            <circle cx="360" cy="240" r="11" className="d-stop" />
            <text x="44" y="36" className="d-label">orders</text>
            <text x="44" y="216" className="d-label">customers</text>
            <text x="236" y="98" className="d-label">WITH monthly AS (…)</text>
            <text x="342" y="282" textAnchor="end" className="d-label">revenue_report</text>
          </svg>
          <figcaption className="muted small">Illustration of what DexFlow draws for a query.</figcaption>
        </figure>
      </div>
    </section>
  );
}

function Index() {
  return (
    <section className="section" id="index" aria-labelledby="index-title">
      <div className="wrap">
        <h2 id="index-title">Skills index</h2>
        <p className="muted index-lead">Every tool I use, with the lines it runs on.</p>
        <div className="index-grid">
          <ul className="skill-index">
            {skillIndex.map(s => (
              <li key={s.name}>
                <span className="skill-name">{s.name}</span>
                <span className="leader" aria-hidden="true" />
                <span className="skill-lines">{s.lines.map(id => <Bullet key={id} id={id} size="sm" />)}</span>
              </li>
            ))}
          </ul>
          <div className="index-side">
            <h3>Practices</h3>
            <ul className="plain-list">{practices.map(p => <li key={p}>{p}</li>)}</ul>
            <h3>Certifications</h3>
            <ul className="plain-list">{certifications.map(c => <li key={c}>{c}</li>)}</ul>
            <h3>Education</h3>
            <p>{education.degree}</p>
            <p className="muted">{education.school}, {education.year}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div className="terminus" aria-hidden="true"><span /></div>
        <div>
          <h2 id="contact-title">Next stop: your team.</h2>
          <p className="contact-lead">
            {person.availability} Email <a href={`mailto:${person.email}`}>{person.email}</a> or message me on LinkedIn.
          </p>
          <div className="row-actions">
            <a className="pill pill-solid" href={`mailto:${person.email}`}><FiMail aria-hidden="true" /> Email me</a>
            <a className="pill" href={person.resume} download={person.resumeName}><FiDownload aria-hidden="true" /> Resume (PDF)</a>
            <a className="pill" href={person.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a>
            <a className="pill" href={person.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <DexFlow />
        <Index />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>© {new Date().getFullYear()} {person.name}. Outside work I run <a href="https://d3xtrverse.com" target="_blank" rel="noopener noreferrer">d3xtrverse.com</a>, a gaming community.</p>
        </div>
      </footer>
    </>
  );
}
