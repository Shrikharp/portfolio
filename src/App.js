import { HashRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom';
import './App.css';
import { profile, projects } from './data/profile';

function Header() {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand" aria-label="Portfolio home">
        <span className="brand-mark">SP</span>
        <span>
          <strong>{profile.name}</strong>
          <small>{profile.role}</small>
        </span>
      </NavLink>

      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/projects">Projects</NavLink>
      </nav>
    </header>
  );
}

function Home() {
  return (
    <main>
      <section className="hero section">
        <div className="hero-copy">
          <p className="eyebrow">Personal Portfolio</p>
          <h1>{profile.name}</h1>
          <p className="lead">{profile.summary}</p>
          <div className="hero-actions">
            <NavLink className="button primary" to="/projects">
              View Projects
            </NavLink>
            <a className="button secondary" href={`mailto:${profile.email.personal}`}>
              Contact Me
            </a>
          </div>
        </div>

        <div className="profile-picture" aria-label={`${profile.name} profile picture`}>
          <div className="portrait-frame">
            <img
              src={profile.photo}
              alt={`${profile.name} profile`}
              onError={(event) => {
                event.currentTarget.src = `${process.env.PUBLIC_URL}/profile-picture.svg`;
              }}
            />
          </div>
        </div>
      </section>

      <section className="section split-section" aria-labelledby="about-heading">
        <div>
          <p className="section-kicker">About Me</p>
          <h2 id="about-heading">Building intelligent systems with practical impact.</h2>
        </div>
        <p>{profile.about}</p>
      </section>

      <section className="section content-grid" aria-label="Portfolio details">
        <article className="info-panel education-panel">
          <p className="section-kicker">Education</p>
          <h2>{profile.education.degree}</h2>
          <dl>
            <div>
              <dt>University</dt>
              <dd>{profile.education.institution}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{profile.education.duration}</dd>
            </div>
            <div>
              <dt>CGPA</dt>
              <dd>{profile.education.cgpa}</dd>
            </div>
          </dl>
        </article>

        <article className="info-panel">
          <p className="section-kicker">Research Interests</p>
          <h2>Areas I Like Exploring</h2>
          <ul className="pill-list">
            {profile.researchInterests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel">
          <p className="section-kicker">Skills</p>
          <h2>Technical Toolkit</h2>
          <ul className="skill-list">
            {profile.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel contact-panel">
          <p className="section-kicker">Personal Details</p>
          <h2>Contact Information</h2>
          <dl>
            <div>
              <dt>Name</dt>
              <dd>{profile.name}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Personal Email</dt>
              <dd>
                <a href={`mailto:${profile.email.personal}`}>{profile.email.personal}</a>
              </dd>
            </div>
            <div>
              <dt>College Email</dt>
              <dd>
                <a href={`mailto:${profile.email.college}`}>{profile.email.college}</a>
              </dd>
            </div>
          </dl>
        </article>
      </section>

      <section className="section content-grid two-column" aria-label="Experience and strengths">
        <article className="info-panel">
          <p className="section-kicker">Leadership</p>
          <h2>Experience Beyond Code</h2>
          <ul className="detail-list">
            {profile.leadership.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="info-panel">
          <p className="section-kicker">Strengths</p>
          <h2>How I Work</h2>
          <ul className="pill-list">
            {profile.strengths.map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}

function Projects() {
  return (
    <main className="section projects-page">
      <div className="page-title">
        <p className="section-kicker">Projects</p>
        <h1>Selected Work</h1>
        <p>
          Machine learning, NLP, Java systems, and research projects from my academic
          and technical work.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-media" aria-hidden="true">
              <span>{project.initials}</span>
            </div>
            <div className="project-content">
              <p className="project-type">{project.type}</p>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <ul className="tech-list" aria-label={`${project.title} technologies`}>
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="project-link" href={project.github} target="_blank" rel="noreferrer">
                GitHub Repository
              </a>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
