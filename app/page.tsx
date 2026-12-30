import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import { Navbar } from "@/app/components/Navbar";
import { HoloIdentityCard } from "@/app/components/HoloIdentityCard";
import { ProtocolTicker } from "@/app/components/ProtocolTicker";
import { ProjectsExplorer } from "@/app/components/ProjectsExplorer";
import { NodeConsole } from "@/app/components/NodeConsole";
import { Icon } from "@/app/components/Icon";
import { LocalTime } from "@/app/components/LocalTime";

const FOCUS_PILLARS = [
  {
    num: "01",
    title: "Full-Stack Web Apps",
    desc: "End-to-end web applications built with Next.js, React, and TypeScript — designed for speed, clean UX, and effortless scaling from MVP to production.",
  },
  {
    num: "02",
    title: "Backend & Microservices",
    desc: "Resilient APIs, distributed Node.js services, caching, message queues, and Dockerized deployments engineered for reliability and maintainability.",
  },
  {
    num: "03",
    title: "Applied AI Products",
    desc: "Custom LLM integrations, smart document parsing, AI assistants, and automated workflows tailored to solve real business problems.",
  },
];

const ABOUT_GRID = [
  { label: "ROLE", value: "Full-Stack Developer · Backend & AI" },
  { label: "BASED IN", value: "Bogura, BD · BST (UTC+6)" },
  { label: "OPEN TO", value: "Full-time Roles & Freelance · Remote" },
  { label: "FOCUS", value: "Microservices, APIs & Applied AI" },
];

const EXPERIENCE = [
  {
    org: "BeeByte Technologies",
    href: "https://beebytetechnologies.com/",
    icon: "briefcase",
    role: "Full Stack Developer",
    period: "Jul 2026 — Dec 2026",
    highlight: true,
    points: [
      "Designed and deployed scalable full-stack services with Next.js, Node.js, and Express.js, and built backend automation to streamline internal workflows.",
    ],
  },
  {
    org: "Freelance Web Developer",
    href: undefined,
    icon: "laptop-code",
    role: "Independent · Full-Stack",
    period: "Aug 2024 — Oct 2025",
    highlight: false,
    points: [
      "Developed and shipped custom full-stack web applications for diverse clients using React.js, Next.js, Node.js, MongoDB, and MySQL.",
    ],
  },
];

const EDUCATION = [
  {
    institution: "Pundra University of Science & Technology",
    icon: "graduation-cap",
    degree: "BSc in Computer Science & Engineering",
    period: "Jan 2023 — Dec 2026",
  },
];

const VOLUNTEERING = [
  {
    org: "PUB Computer & Programming Club",
    href: "https://www.facebook.com/PUBCPC",
    icon: "code",
    role: "President, Vice President & General Secretary",
    period: "Jul 2024 — Oct 2026",
  },
  {
    org: "BASIS Students' Forum PUB Chapter",
    href: "https://www.facebook.com/bsfpubchapter",
    icon: "users",
    role: "Co-convener",
    period: "Oct 2024 — Nov 2025",
  },
  {
    org: "NASA International Space App Challenge",
    href: undefined,
    icon: "globe",
    role: "Volunteer",
    period: "2024",
  },
];

export default function Home() {
  return (
    <div className="site-root" id="top">
      <Navbar />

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
                <span>Message Me</span>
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
            </div>
          </div>

          <HoloIdentityCard />
        </header>

        {/* Minimal Tech Stack Marquee */}
        <ProtocolTicker skills={skills} />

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
        </section>

        {/* 02 EXPERIENCE */}
        <section id="experience" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">02</span>
            <span className="section-name">EXPERIENCE</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="exp-timeline">
            {EXPERIENCE.map((item) => (
              <article key={item.org} className="exp-item">
                <span
                  className={`exp-dot ${item.highlight ? "is-current" : ""}`}
                  aria-hidden="true"
                />
                <div className="exp-body">
                  <div className="exp-head">
                    <h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="exp-org-link"
                        >
                          <span>{item.org}</span>
                          <Icon name="arrow-up-right-from-square" />
                        </a>
                      ) : (
                        item.org
                      )}
                    </h3>
                    <span className="exp-period">{item.period}</span>
                  </div>
                  <div className="exp-role">
                    <Icon name={item.icon} className="exp-role-icon" />
                    <span>{item.role}</span>
                  </div>
                  <div className="exp-desc">
                    {item.points.map((pt) => (
                      <p key={pt}>{pt}</p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 03 EDUCATION */}
        <section id="education" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">03</span>
            <span className="section-name">EDUCATION</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="edu-list">
            {EDUCATION.map((item) => (
              <article key={item.institution} className="edu-row">
                <div className="edu-left">
                  <span className="edu-icon-box" aria-hidden="true">
                    <Icon name={item.icon} />
                  </span>
                  <div className="edu-main">
                    <h3>{item.institution}</h3>
                    <p>{item.degree}</p>
                  </div>
                </div>
                <span className="edu-period">{item.period}</span>
              </article>
            ))}
          </div>
        </section>

        {/* 04 SELECTED PROJECTS */}
        <section id="projects" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">04</span>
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

        {/* 05 STACK */}
        <section id="stack" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">05</span>
            <span className="section-name">STACK</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="stack-chips" id="skillsContainer">
            {skills.map((skill) => (
              <span key={skill.name} className="stack-chip">
                <Icon name={skill.icon} className="stack-chip-icon" />
                <span>{skill.name}</span>
              </span>
            ))}
          </div>
        </section>

        {/* 06 LEADERSHIP & VOLUNTEERING */}
        <section id="volunteering" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">06</span>
            <span className="section-name">LEADERSHIP &amp; VOLUNTEERING</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <div className="edu-list">
            {VOLUNTEERING.map((item) => (
              <article key={item.org} className="edu-row">
                <div className="edu-left">
                  <span className="edu-icon-box" aria-hidden="true">
                    <Icon name={item.icon} />
                  </span>
                  <div className="edu-main">
                    <h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="exp-org-link"
                        >
                          <span>{item.org}</span>
                          <Icon name="arrow-up-right-from-square" />
                        </a>
                      ) : (
                        item.org
                      )}
                    </h3>
                    <p>{item.role}</p>
                  </div>
                </div>
                <span className="edu-period">{item.period}</span>
              </article>
            ))}
          </div>
        </section>

        {/* 07 CONSOLE */}
        <section id="console" className="content-section">
          <div className="section-eyebrow-row">
            <span className="section-num">07</span>
            <span className="section-name">INTERACTIVE CONSOLE</span>
            <span className="section-rule" aria-hidden="true" />
          </div>

          <NodeConsole skills={skills} projects={projects} />
        </section>

        {/* Footer */}
        <footer className="site-footer">
          <span>© 2027 · Sakibul Islam</span>
          <span className="footer-right-meta">
            Bogura · <LocalTime />
          </span>
        </footer>
      </main>
    </div>
  );
}
