import Image from "next/image";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import { Navbar } from "@/app/components/Navbar";
import { CopyEmailButton } from "@/app/components/CopyEmailButton";
import { HoloIdentityCard } from "@/app/components/HoloIdentityCard";
import { ProtocolTicker } from "@/app/components/ProtocolTicker";
import { ProjectsExplorer } from "@/app/components/ProjectsExplorer";
import { NodeConsole } from "@/app/components/NodeConsole";
import { Icon } from "@/app/components/Icon";

const PROTOCOL_PILLARS = [
  {
    title: "Backend & Microservices",
    icon: "fa-solid fa-network-wired",
    accent: "cyan",
    desc: "Designing resilient Node.js and Express services, Kong API gateways, RabbitMQ event pipelines, and Dockerized production deployments.",
    tags: ["Node.js", "Microservices", "Docker", "RabbitMQ"],
  },
  {
    title: "Data, Auth & Caching",
    icon: "fa-solid fa-database",
    accent: "violet",
    desc: "Architecting high-throughput persistence with PostgreSQL and MongoDB, low-latency Redis caching, and secure JWT/OIDC flows with Keycloak.",
    tags: ["PostgreSQL", "MongoDB", "Redis", "Keycloak"],
  },
  {
    title: "Full-Stack & Applied AI",
    icon: "fa-solid fa-wand-magic-sparkles",
    accent: "emerald",
    desc: "Shipping type-safe Next.js and React interfaces powered by intelligent matching, resume analysis, and applied AI workflows.",
    tags: ["Next.js", "TypeScript", "React", "Applied AI"],
  },
];

export default function Home() {
  return (
    <div className="site-root" id="top">
      {/* Ambient Background Layers */}
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb bg-orb-cyan" aria-hidden="true" />
      <div className="bg-orb bg-orb-violet" aria-hidden="true" />

      <Navbar />

      <div className="above-fold">
        <div className="site-wrapper">
          {/* Hero */}
          <header className="hero">
            <div className="hero-content">
              <p className="hero-title-prefix">
                Hi, I&apos;m{" "}
                <span className="hero-name-highlight">Sakibul Islam</span>
              </p>
              <h1>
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
                    <Icon name="file-arrow-down" />
                  </span>
                  <span className="btn-resume-label">View Resume</span>
                  <span className="btn-resume-meta" aria-hidden="true">
                    PDF
                    <Icon name="arrow-up-right-from-square" />
                  </span>
                </a>
                <a
                  href="https://wa.me/8801780775100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <span className="btn-whatsapp-icon" aria-hidden="true">
                    <Icon name="whatsapp" />
                  </span>
                  <span className="btn-whatsapp-label">Contact via WhatsApp</span>
                  <span className="btn-whatsapp-meta" aria-hidden="true">
                    LIVE
                    <Icon name="arrow-up-right-from-square" />
                  </span>
                </a>
              </div>
            </div>

            <div className="hero-photo">
              <HoloIdentityCard />
            </div>
          </header>
        </div>

        {/* Infinite Protocol Ticker */}
        <ProtocolTicker skills={skills} />
      </div>

      <div className="site-wrapper">
        {/* Core Protocol Architecture Pillars */}
        <section id="architecture">
          <div className="section-header">
            <span className="section-index">01 CORE PROTOCOL LAYERS</span>
            <h2 className="section-title">Engineering Focus</h2>
          </div>

          <div className="pillars-grid">
            {PROTOCOL_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className={`pillar-card accent-${pillar.accent}`}
              >
                <div className="pillar-top">
                  <span className="pillar-icon">
                    <Icon name={pillar.icon} />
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
          <div className="section-header">
            <span className="section-index">02 PROTOCOL STACK &amp; COMMS</span>
            <h2 className="section-title">Capabilities &amp; Identity</h2>
          </div>

          <div className="about-grid">
            <div className="info-card">
              <div className="info-card-header">
                <h3>
                  <Icon name="microchip" />
                  Technical Capabilities
                </h3>
                <span className="card-badge">{skills.length} MODULES</span>
              </div>
              <div className="skills-grid" id="skillsContainer">
                {skills.map((skill) => (
                  <span key={skill.name} className="skill-tag">
                    <Icon name={skill.icon} />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="info-card" id="contact">
              <div className="info-card-header">
                <h3>
                  <Icon name="satellite-dish" />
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
                  <Icon name="github" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/isakibul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="LinkedIn"
                >
                  <Icon name="linkedin-in" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.instagram.com/_itsakib_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label="Instagram"
                >
                  <Icon name="instagram" />
                  <span>Instagram</span>
                </a>
              </div>

              <div className="contact-rows">
                <div className="contact-row">
                  <div className="contact-row-left">
                    <Icon name="envelope" />
                    <a href="mailto:isakibul108@gmail.com">
                      isakibul108@gmail.com
                    </a>
                  </div>
                  <CopyEmailButton email="isakibul108@gmail.com" />
                </div>
                <div className="contact-row">
                  <div className="contact-row-left">
                    <Icon name="location-dot" />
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
            <span className="section-index">03 ON-CHAIN &amp; CLOUD BUILDS</span>
            <h2 className="section-title">Selected Projects</h2>
          </div>

          <ProjectsExplorer projects={projects} />
        </section>

        {/* Interactive Node Console */}
        <section id="console">
          <div className="section-header">
            <span className="section-index">04 INTERACTIVE TERMINAL</span>
            <h2 className="section-title">Query Node Console</h2>
          </div>

          <NodeConsole skills={skills} projects={projects} />
        </section>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <div className="footer-main">
            <div className="footer-brand-col">
              <a href="#top" className="footer-brand">
                <span className="footer-brand-mark" aria-hidden="true">
                  <Image
                    src="/logo.png"
                    alt=""
                    width={28}
                    height={28}
                    className="nav-brand-logo"
                    unoptimized
                  />
                </span>
                <span className="footer-brand-name">Sakibul Islam</span>
              </a>
              <p className="footer-tagline">
                Full-Stack Developer crafting scalable backend systems, APIs,
                and applied AI products.
              </p>
              <span className="footer-status-pill">
                <span className="status-dot" />
                <span>OPEN FOR ROLES</span>
              </span>
            </div>

            <div className="footer-nav-col">
              <span className="footer-col-title">Navigation</span>
              <div className="footer-nav-links">
                <a href="#top">Overview</a>
                <a href="#architecture">Protocols</a>
                <a href="#about">Stack</a>
                <a href="#projects">Deployments</a>
                <a href="#console">Console</a>
              </div>
            </div>

            <div className="footer-social-col">
              <span className="footer-col-title">Connect</span>
              <div className="footer-socials">
                <a
                  href="https://github.com/isakibul"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Icon name="github" />
                </a>
                <a
                  href="https://www.linkedin.com/in/isakibul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Icon name="linkedin-in" />
                </a>
                <a
                  href="https://wa.me/8801780775100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                >
                  <Icon name="whatsapp" />
                </a>
                <a
                  href="mailto:isakibul108@gmail.com"
                  className="footer-social-btn"
                  aria-label="Email"
                  title="Email"
                >
                  <Icon name="envelope" />
                </a>
              </div>
              <a
                href="mailto:isakibul108@gmail.com"
                className="footer-email-link"
              >
                isakibul108@gmail.com
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <span className="footer-copy">
              © 2026 Sakibul Islam · Bogura, Bangladesh (UTC+6)
            </span>
            <a href="#top" className="footer-top-link">
              <span>BACK TO TOP</span>
              <Icon name="arrow-up" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
