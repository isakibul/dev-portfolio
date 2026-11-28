import skills from "@/data/skills.json";
import projects from "@/data/projects.json";

export default function Home() {
  return (
    <div className="site-wrapper">
      {/* Hero */}
      <header className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">
            <span className="status-dot" />
            Sakibul Islam
          </p>
          <h1>
            <span className="hero-title-prefix">Backend-Focused</span>
            <br />
            <em>Full-Stack</em>
            <br />
            Developer
          </h1>
          <p className="hero-desc">
            I design and develop scalable, maintainable web applications with a
            focus on backend architecture, API design, and applied{" "}
            <strong>AI integration</strong>.
          </p>
          <div className="hero-actions">
            <a
              href="https://drive.google.com/drive/folders/1gCXCl1-Htps8BKLS_biQW45tDT1CYQzI?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i
                className="fa-solid fa-download btn-icon-download"
                aria-hidden="true"
              />
              View Resume
            </a>
            <a
              href="https://wa.me/8801780775100"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <i
                className="fa-brands fa-whatsapp btn-icon-chat"
                aria-hidden="true"
              />
              Contact via WhatsApp
            </a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="avatar-frame">
            <img src="/logo.png" alt="Sakibul Islam" />
            <span className="avatar-badge">
              <span className="badge-dot" />
              Available for roles
            </span>
          </div>
        </div>
      </header>

      {/* About */}
      <section id="about">
        <div className="about-grid">
          <div className="info-card">
            <h3>Technical Capabilities</h3>
            <div className="skills-grid" id="skillsContainer">
              {skills.map((skill) => (
                <span key={skill.name} className="skill-tag">
                  <i className={skill.icon} aria-hidden="true" />
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
          <div className="info-card">
            <h3>Professional Contact</h3>
            <div className="socials">
              <a
                href="https://github.com/isakibul"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <i className="fa-brands fa-github" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/isakibul/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </a>
              <a
                href="https://www.instagram.com/_itsakib_/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label="Instagram"
              >
                <i className="fa-brands fa-instagram" aria-hidden="true" />
              </a>
            </div>
            <div className="contact-row">
              <i className="fa-solid fa-envelope" aria-hidden="true" />
              <a href="mailto:isakibul108@gmail.com">isakibul108@gmail.com</a>
            </div>
            <div className="contact-row">
              <i className="fa-solid fa-location-dot" aria-hidden="true" />
              <span>Bogura, Bangladesh</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects">
        <h3 className="section-label">Selected Projects</h3>
        <div className="projects-grid" id="projectsContainer">
          {projects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-img-wrap">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-overlay">
                  <i className="fa-solid fa-code project-overlay-icon" />
                </div>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <div className="project-subtitle">{project.subtitle}</div>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div
                  className="project-actions"
                  aria-label={`${project.title} links`}
                >
                  {project.actions.map((action) =>
                    action.href ? (
                      <a
                        key={action.label}
                        className="project-action"
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {action.label}
                      </a>
                    ) : (
                      <span
                        key={action.label}
                        className="project-action is-disabled"
                        aria-disabled="true"
                      >
                        {action.label}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
