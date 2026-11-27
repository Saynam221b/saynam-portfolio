import { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiMoon, FiSun, FiDownload } from 'react-icons/fi';
import Pipeline from './components/Pipeline';
import { person, experience, project, skills, certifications, education } from './data/profile';

const THEME_KEY = 'portfolio-theme';

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch { /* storage blocked: fall back to system */ }
    return null; // follow system setting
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
          <a href="#experience">Experience</a>
          <a href="#dexflow">DexFlow</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          type="button"
          className="theme-toggle"
          onClick={toggle}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" id="top">
      <div className="hero-copy">
        <h1>{person.name}</h1>
        <p className="hero-role">{person.role}, {person.location}</p>
        <p className="hero-intro">{person.intro}</p>
        <ul className="facts">
          {person.facts.map(f => <li key={f}>{f}</li>)}
        </ul>
        <div className="actions">
          <a className="button primary" href={person.resume} download="Saynam_Sharma_Data_Engineer_Resume.pdf">
            <FiDownload aria-hidden="true" /> Download resume
          </a>
          <a className="button" href={`mailto:${person.email}`}>
            <FiMail aria-hidden="true" /> Email me
          </a>
        </div>
        <p className="availability">{person.availability}</p>
      </div>
      <Pipeline />
    </section>
  );
}

function Experience() {
  return (
    <section className="section wrap" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="exp">
        <div className="exp-side">
          <h3 className="company">{experience.company}</h3>
          <p className="muted">{experience.where}</p>
          <ol className="roles" aria-label="Roles, most recent first">
            {experience.roles.map(r => (
              <li key={r.title}>
                <span className="role-title">{r.title}</span>
                <span className="muted">{r.dates}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="exp-work">
          {experience.projects.map(p => (
            <article className="work" key={p.name}>
              <h4>{p.name}</h4>
              <p className="stack">{p.stack.join(', ')}</p>
              <ul>
                {p.points.map(pt => <li key={pt}>{pt}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function DexFlow() {
  return (
    <section className="section wrap" id="dexflow" aria-labelledby="dexflow-title">
      <h2 id="dexflow-title">Side project: {project.name}</h2>
      <div className="project">
        <p className="project-summary">{project.summary}</p>
        <div>
          <ul>
            {project.points.map(pt => <li key={pt}>{pt}</li>)}
          </ul>
          <p className="stack">{project.stack.join(', ')}</p>
          <div className="actions">
            <a className="button primary" href={project.live} target="_blank" rel="noopener noreferrer">Try DexFlow</a>
            <a className="button" href={project.source} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" /> Source code
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section wrap" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="skills">
        {skills.map(s => (
          <div key={s.group}>
            <dt>{s.group}</dt>
            <dd>{s.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
      <div className="creds">
        <div>
          <h3>Certifications</h3>
          <ul>{certifications.map(c => <li key={c}>{c}</li>)}</ul>
        </div>
        <div>
          <h3>Education</h3>
          <p>{education.degree}</p>
          <p className="muted">{education.school}, {education.year}</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section wrap contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Hiring for a data engineering role?</h2>
      <p className="contact-lead">
        Email me at <a href={`mailto:${person.email}`}>{person.email}</a>, or message me on LinkedIn.
      </p>
      <ul className="links">
        <li><a href={person.linkedin} target="_blank" rel="noopener noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn</a></li>
        <li><a href={person.github} target="_blank" rel="noopener noreferrer"><FiGithub aria-hidden="true" /> GitHub</a></li>
        <li><a href={person.resume} download="Saynam_Sharma_Data_Engineer_Resume.pdf"><FiDownload aria-hidden="true" /> Resume (PDF)</a></li>
      </ul>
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
        <Experience />
        <DexFlow />
        <Skills />
        <Contact />
      </main>
      <footer className="site-footer wrap">
        <p>© {new Date().getFullYear()} {person.name}. Outside work I run <a href="https://d3xtrverse.com" target="_blank" rel="noopener noreferrer">d3xtrverse.com</a>, a gaming community.</p>
      </footer>
    </>
  );
}
