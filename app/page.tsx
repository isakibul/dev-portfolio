import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import { Navbar } from "@/app/components/Navbar";
import { HoloIdentityCard } from "@/app/components/HoloIdentityCard";
import { ProjectsExplorer } from "@/app/components/ProjectsExplorer";
import { NodeConsole } from "@/app/components/NodeConsole";
import { Icon } from "@/app/components/Icon";
import { LocalTime } from "@/app/components/LocalTime";

const FOCUS_PILLARS = [
  {
    num: "01",
    title: "Backend & microservices",
    desc: "Node.js and Express services, PostgreSQL, Redis caching, RabbitMQ event pipelines, and Dockerized production deployments.",
  },
  {
    num: "02",
    title: "Applied AI products",
    desc: "Intelligent job matching, resume analysis, candidate discovery, and role-based AI workflows built to ship cleanly.",
  },
  {
    num: "03",
    title: "Full-stack web apps",
    desc: "Type-safe Next.js and React interfaces paired with scalable APIs, clean data models, and responsive performance.",
  },
];

const ABOUT_GRID = [
  { label: "ROLE", value: "Full-Stack Developer · Backend & AI" },
  { label: "BASED IN", value: "Bogura, BD · BST (UTC+6)" },
  { label: "OPEN TO", value: "Full-time roles & freelance · Remote" },
  { label: "FOCUS", value: "Microservices, APIs & Applied AI" },
];

export default function Home() {
  return (
    <div className="site-root" id="top">
      <Navbar projects={projects} />

      <main className="page-container">
        {/* Hero */}
        <header className="hero-section">
          <div className="hero-left">
            <h1 className="hero-heading">
              Hey, I&apos;m <em className="serif-accent">Sakibul.</em>
              <br />
              I build scalable
              <br />
              web &amp; AI products.
            </h1>

            <p className="hero-sub">
              Full-Stack Developer based in Bogura, BD — focused on{" "}
              <strong>backend architecture, APIs &amp; applied AI</strong>.
            </p>

            <div className="hero-cta-row">
              <a
                href="https://wa.me/8801780775100"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <span>Message me</span>
                <Icon name="arrow-right" />
              </a>

              <a
                href="https://drive.google.com/drive/folders/1gCXCl1-Htps8BKLS_biQW45tDT1CYQzI?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Resume
              </a>

              <div className="hero-social-icons" aria-label="Social links">
                <a
                  href="https://github.com/isakibul"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Icon name="github" />
                </a>
                <a
                  href="https://www.linkedin.com/in/isakibul/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Icon name="linkedin-in" />
                </a>
                <a
                  href="https://www.instagram.com/_itsakib_/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <Icon name="instagram" />
                </a>
                <a
                  href="mailto:isakibul108@gmail.com"
                  aria-label="Email"
                  title="isakibul108@gmail.com"
                >
                  <Icon name="envelope" />
                </a>
              </div>
            </div>
          </div>

          <HoloIdentityCard />
        </header>

        {/* Metrics Strip */}
        <div className="metrics-bar" aria-label="Portfolio highlights">
          <div className="metric-cell">
            <span className="metric-num">{projects.length}</span>
            <span className="metric-lbl">featured builds</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">{skills.length}+</span>
            <span className="metric-lbl">core technologies</span>
          </div>
          <div className="metric-cell">
            <span className="metric-num">2</span>
            <span className="metric-lbl">live deployments</span>
          </div>
        </div>

        {/* 01 ABOUT */}
        <section id="about" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">01</span>
            <span className="section-name">ABOUT</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <p className="about-lead">
            I&apos;m a full-stack developer who designs and builds scalable,
            maintainable web applications — from Dockerized Node.js
            microservices and clean API architectures to applied AI platforms.
          </p>

          <div className="about-meta-grid">
            {ABOUT_GRID.map((item) => (
              <div key={item.label} className="about-meta-cell">
                <span className="about-meta-label">{item.label}</span>
                <span className="about-meta-value">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="pillars-row">
            {FOCUS_PILLARS.map((pillar) => (
              <div key={pillar.num} className="pillar-box">
                <span className="pillar-num">{pillar.num}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
              </div>
            ))}
          </div>

          <a href="#contact" className="inline-accent-link">
            <span>Let&apos;s work together</span>
            <Icon name="arrow-right" />
          </a>
        </section>

        {/* 02 SELECTED PROJECTS */}
        <section id="projects" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">02</span>
            <span className="section-name">SELECTED PROJECTS</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <ProjectsExplorer projects={projects} />

          <a
            href="https://github.com/isakibul"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-subtle-link"
          >
            <span>All repositories on GitHub</span>
            <Icon name="arrow-right" />
          </a>
        </section>

        {/* 03 STACK */}
        <section id="stack" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">03</span>
            <span className="section-name">STACK</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="stack-chips" id="skillsContainer">
            {skills.map((skill) => (
              <span key={skill.name} className="stack-chip">
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        {/* 04 CONSOLE */}
        <section id="console" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">04</span>
            <span className="section-name">INTERACTIVE CONSOLE</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <NodeConsole skills={skills} projects={projects} />
        </section>

        {/* GET IN TOUCH CTA */}
        <section id="contact" className="cta-section">
          <div className="cta-card">
            <span className="cta-eyebrow">GET IN TOUCH</span>
            <h2 className="cta-heading">
              Have an idea? <em className="serif-accent">Let&apos;s build it.</em>
            </h2>
            <p className="cta-desc">
              Open to full-time roles and freelance work — reach out any way
              that&apos;s easiest.
            </p>
            <div className="cta-actions">
              <a
                href="https://wa.me/8801780775100"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent"
              >
                <span>WhatsApp me</span>
                <Icon name="arrow-right" />
              </a>
              <a href="mailto:isakibul108@gmail.com" className="btn-ghost">
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/isakibul/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/isakibul"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                GitHub
              </a>
              <a
                href="https://drive.google.com/drive/folders/1gCXCl1-Htps8BKLS_biQW45tDT1CYQzI?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Resume
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <span>© 2027 Sakibul Islam</span>
          <span className="footer-right-meta">
            Bogura · <LocalTime /> · press <kbd>/</kbd> to search
          </span>
        </footer>
      </main>
    </div>
  );
}
