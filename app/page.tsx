import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import { Navbar } from "@/app/components/Navbar";
import { CopyEmailButton } from "@/app/components/CopyEmailButton";
import { CursorGlow } from "@/app/components/CursorGlow";
import { HoloIdentityCard } from "@/app/components/HoloIdentityCard";
import { ProtocolTicker } from "@/app/components/ProtocolTicker";
import { ProjectsExplorer } from "@/app/components/ProjectsExplorer";
import { NodeConsole } from "@/app/components/NodeConsole";
import { ParallaxController } from "@/app/components/ParallaxController";

const PROTOCOL_PILLARS = [
  {
    title: "Backend & Microservices",
    icon: "fa-solid fa-network-wired",
    accent: "cyan",
    parallax: "0.05",
    desc: "Designing resilient Node.js and Express services, Kong API gateways, RabbitMQ event pipelines, and Dockerized production deployments.",
    tags: ["Node.js", "Microservices", "Docker", "RabbitMQ"],
  },
  {
    title: "Data, Auth & Caching",
    icon: "fa-solid fa-database",
    accent: "violet",
    parallax: "-0.04",
    desc: "Architecting high-throughput persistence with PostgreSQL and MongoDB, low-latency Redis caching, and secure JWT/OIDC flows with Keycloak.",
    tags: ["PostgreSQL", "MongoDB", "Redis", "Keycloak"],
  },
  {
    title: "Full-Stack & Applied AI",
    icon: "fa-solid fa-wand-magic-sparkles",
    accent: "emerald",
    parallax: "0.06",
    desc: "Shipping type-safe Next.js and React interfaces powered by intelligent matching, resume analysis, and applied AI workflows.",
    tags: ["Next.js", "TypeScript", "React", "Applied AI"],
  },
];

export default function Home() {
  return (
    <div className="site-root" id="top">
      {/* Ambient Background Layers */}
      <div
        className="bg-grid"
        aria-hidden="true"
        data-parallax=""
        data-parallax-mode="bg"
        data-parallax-speed="-0.06"
        data-parallax-max="120"
      />
      <div
        className="bg-orb bg-orb-cyan"
        aria-hidden="true"
        data-parallax=""
        data-parallax-mode="bg"
        data-parallax-speed="-0.22"
        data-parallax-max="260"
      />
      <div
        className="bg-orb bg-orb-violet"
        aria-hidden="true"
        data-parallax=""
        data-parallax-mode="bg"
        data-parallax-speed="0.16"
        data-parallax-max="240"
      />
      <CursorGlow />
      <ParallaxController />

      <Navbar />

      <div className="site-wrapper">
        {/* Hero */}
        <header className="hero">
          <div
            className="hero-content"
            data-parallax=""
            data-parallax-speed="0.06"
            data-parallax-max="32"
            data-parallax-desktop="true"
          >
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
                className="btn btn-whatsapp"
              >
                <span className="btn-whatsapp-icon" aria-hidden="true">
                  <i className="fa-brands fa-whatsapp" />
                </span>
                <span className="btn-whatsapp-label">Contact via WhatsApp</span>
                <span className="btn-whatsapp-meta" aria-hidden="true">
                  LIVE
                  <i className="fa-solid fa-arrow-up-right-from-square" />
                </span>
              </a>
            </div>
          </div>

          <div
            className="hero-photo"
            data-parallax=""
            data-parallax-speed="-0.09"
            data-parallax-max="42"
            data-parallax-desktop="true"
          >
            <HoloIdentityCard />
          </div>
        </header>
      </div>

      {/* Infinite Protocol Ticker */}
      <ProtocolTicker skills={skills} />

      <div className="site-wrapper">
        {/* Core Protocol Architecture Pillars */}
        <section id="architecture">
          <div
            className="section-header"
            data-parallax=""
            data-parallax-speed="-0.04"
            data-parallax-max="22"
          >
            <span className="section-index">01 CORE PROTOCOL LAYERS</span>
            <h2 className="section-title">Engineering Focus</h2>
          </div>

          <div className="pillars-grid">
            {PROTOCOL_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`pillar-card accent-${pillar.accent}`}
                data-parallax=""
                data-parallax-speed={pillar.parallax}
                data-parallax-max="26"
                data-parallax-desktop="true"
              >
                <div className="pillar-top">
                  <span className="pillar-icon">
                    <i className={pillar.icon} aria-hidden="true" />
                  </span>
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
          <div
            className="section-header"
            data-parallax=""
            data-parallax-speed="-0.04"
            data-parallax-max="22"
          >
            <span className="section-index">02 PROTOCOL STACK &amp; COMMS</span>
            <h2 className="section-title">Capabilities &amp; Identity</h2>
          </div>

          <div className="about-grid">
            <div
              className="info-card"
              data-parallax=""
              data-parallax-speed="-0.04"
              data-parallax-max="24"
              data-parallax-desktop="true"
            >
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

            <div
              className="info-card"
              id="contact"
              data-parallax=""
              data-parallax-speed="0.04"
              data-parallax-max="24"
              data-parallax-desktop="true"
            >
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
          <div
            className="section-header"
            data-parallax=""
            data-parallax-speed="-0.04"
            data-parallax-max="22"
          >
            <span className="section-index">03 ON-CHAIN &amp; CLOUD BUILDS</span>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <ProjectsExplorer projects={projects} />
        </section>

        {/* Interactive Node Console */}
        <section id="console">
          <div
            className="section-header"
            data-parallax=""
            data-parallax-speed="-0.04"
            data-parallax-max="22"
          >
            <span className="section-index">04 INTERACTIVE TERMINAL</span>
            <h2 className="section-title">Query Node Console</h2>
          </div>

          <div
            data-parallax=""
            data-parallax-speed="-0.03"
            data-parallax-max="20"
            data-parallax-desktop="true"
          >
            <NodeConsole skills={skills} projects={projects} />
          </div>
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <div className="footer-left">
            <span className="status-dot" />
            <span>SAKIBUL ISLAM</span>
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
