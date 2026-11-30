import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import {
  Web3Navbar,
  CopyEmailButton,
  CursorGlow,
} from "@/app/components/Web3Shell";
import {
  HoloIdentityCard,
  ProtocolTicker,
  ProjectsExplorer,
  NodeConsole,
} from "@/app/components/Web3RichSections";

const PROTOCOL_PILLARS = [
  {
    layer: "LAYER_01",
    title: "Backend & Microservices",
    icon: "fa-solid fa-network-wired",
    accent: "cyan",
    desc: "Designing resilient Node.js and Express services, Kong API gateways, RabbitMQ event pipelines, and Dockerized production deployments.",
    tags: ["Node.js", "Microservices", "Docker", "RabbitMQ"],
  },
  {
    layer: "LAYER_02",
    title: "Data, Auth & Caching",
    icon: "fa-solid fa-database",
    accent: "violet",
    desc: "Architecting high-throughput persistence with PostgreSQL and MongoDB, low-latency Redis caching, and secure JWT/OIDC flows with Keycloak.",
    tags: ["PostgreSQL", "MongoDB", "Redis", "Keycloak"],
  },
  {
    layer: "LAYER_03",
    title: "Full-Stack & Applied AI",
    icon: "fa-solid fa-wand-magic-sparkles",
    accent: "emerald",
    desc: "Shipping type-safe Next.js and React interfaces powered by intelligent matching, resume analysis, and applied AI workflows.",
    tags: ["Next.js", "TypeScript", "React", "Applied AI"],
  },
];

export default function Home() {
  return (
    <div className="web3-root" id="top">
      {/* Ambient Web3 Background Layers */}
      <div className="web3-bg-grid" aria-hidden="true" />
      <div className="web3-orb web3-orb-cyan" aria-hidden="true" />
      <div className="web3-orb web3-orb-violet" aria-hidden="true" />
      <CursorGlow />

      <Web3Navbar />

      <div className="site-wrapper">
        {/* Hero */}
        <header className="hero">
          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="status-dot" />
              <span>NODE // SAKIBUL ISLAM</span>
              <span className="eyebrow-hash">0x5A4B...1B08</span>
            </div>

            <h1>
              <span className="hero-title-prefix">Backend-Focused</span>
              <br />
              <em className="hero-gradient-text">Full-Stack</em>
              <br />
              Developer
            </h1>

            <p className="hero-desc">
              I design and develop scalable, maintainable web applications with
              a focus on backend architecture, API design, and applied{" "}
              <strong>AI integration</strong>.
            </p>

            <div className="hero-actions">
              <a
                href="https://drive.google.com/drive/folders/1gCXCl1-Htps8BKLS_biQW45tDT1CYQzI?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-resume"
              >
                <span className="btn-resume-icon" aria-hidden="true">
                  <i className="fa-solid fa-file-arrow-down" />
                </span>
                <span className="btn-resume-label">View Resume</span>
                <span className="btn-resume-meta" aria-hidden="true">
                  PDF
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </span>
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
                <span>Contact via WhatsApp</span>
              </a>
            </div>

            <div className="hero-metrics" aria-label="Developer overview stats">
              <div className="metric-item">
                <span className="metric-value">0{projects.length}</span>
                <span className="metric-label">Shipped Builds</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric-item">
                <span className="metric-value">{skills.length}+</span>
                <span className="metric-label">Core Modules</span>
              </div>
              <div className="metric-divider" aria-hidden="true" />
              <div className="metric-item">
                <span className="metric-value">API + AI</span>
                <span className="metric-label">Architecture</span>
              </div>
            </div>
          </div>

          <div className="hero-photo">
            <HoloIdentityCard />
          </div>
        </header>
      </div>

      {/* Infinite Protocol Ticker */}
      <ProtocolTicker skills={skills} />

      <div className="site-wrapper">
        {/* Core Protocol Architecture Pillars */}
        <section id="architecture">
          <div className="section-header">
            <span className="section-index">01 // CORE PROTOCOL LAYERS</span>
            <h2 className="section-title">Engineering Focus</h2>
          </div>

          <div className="pillars-grid">
            {PROTOCOL_PILLARS.map((pillar) => (
              <div
                key={pillar.layer}
                className={`pillar-card accent-${pillar.accent}`}
              >
                <div className="pillar-top">
                  <span className="pillar-icon">
                    <i className={pillar.icon} aria-hidden="true" />
                  </span>
                  <span className="pillar-layer">{pillar.layer}</span>
                </div>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                <div className="pillar-tags">
                  {pillar.tags.map((t) => (
                    <span key={t} className="pillar-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About: Stack & Contact */}
        <section id="about">
          <div className="section-header">
            <span className="section-index">02 // PROTOCOL STACK &amp; COMMS</span>
            <h2 className="section-title">Capabilities &amp; Identity</h2>
          </div>

          <div className="about-grid">
            <div className="info-card">
              <div className="info-card-header">
                <h3>
                  <i className="fa-solid fa-microchip" aria-hidden="true" />
                  Technical Capabilities
                </h3>
                <span className="card-badge">{skills.length} MODULES</span>
              </div>
              <div className="skills-grid" id="skillsContainer">
                {skills.map((skill) => (
                  <span key={skill.name} className="skill-tag">
                    <i className={skill.icon} aria-hidden="true" />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="info-card" id="contact">
              <div className="info-card-header">
                <h3>
                  <i className="fa-solid fa-satellite-dish" aria-hidden="true" />
                  Professional Contact
                </h3>
                <span className="card-badge is-live">ONLINE</span>
              </div>

              <div className="socials">
                <a
                  href="https://github.com/isakibul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="GitHub"
                >
                  <i className="fa-brands fa-github" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/isakibul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/_itsakib_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <i className="fa-brands fa-instagram" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>

              <div className="contact-rows">
                <div className="contact-row">
                  <div className="contact-row-left">
                    <i className="fa-solid fa-envelope" aria-hidden="true" />
                    <a href="mailto:isakibul108@gmail.com">
                      isakibul108@gmail.com
                    </a>
                  </div>
                  <CopyEmailButton email="isakibul108@gmail.com" />
                </div>
                <div className="contact-row">
                  <div className="contact-row-left">
                    <i
                      className="fa-solid fa-location-dot"
                      aria-hidden="true"
                    />
                    <span>Bogura, Bangladesh</span>
                  </div>
                  <span className="coord-tag">UTC+6</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects">
          <div className="section-header">
            <span className="section-index">03 // ON-CHAIN &amp; CLOUD BUILDS</span>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <ProjectsExplorer projects={projects} />
        </section>

        {/* Interactive Node Console */}
        <section id="console">
          <div className="section-header">
            <span className="section-index">04 // INTERACTIVE TERMINAL</span>
            <h2 className="section-title">Query Node Console</h2>
          </div>

          <NodeConsole skills={skills} projects={projects} />
        </section>

        {/* Footer */}
        <footer className="web3-footer">
          <div className="footer-left">
            <span className="status-dot" />
            <span>SAKIBUL ISLAM // BUILT FOR SCALE</span>
          </div>
          <a href="#top" className="footer-top-link">
            <span>BACK TO TOP</span>
            <i className="fa-solid fa-arrow-up" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </div>
  );
}
