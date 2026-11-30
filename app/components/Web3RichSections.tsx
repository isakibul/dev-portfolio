"use client";

import { useState, useRef } from "react";

export interface SkillItem {
  name: string;
  icon: string;
}

export interface ProjectAction {
  label: string;
  href: string;
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  actions: ProjectAction[];
}

/* ── 1. Holographic 3D Tilt Identity Card ── */
export function HoloIdentityCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [copiedHash, setCopiedHash] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 14,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const copyIdentity = async () => {
    try {
      await navigator.clipboard.writeText("isakibul108@gmail.com");
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="holo-perspective">
      <div
        ref={cardRef}
        className="identity-card"
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        <div
          className="identity-holo-glare"
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(0, 240, 255, 0.24), transparent 58%)`,
          }}
        />

        <div className="identity-card-top">
          <span className="identity-chip">SBT // #001</span>
          <span className="identity-verified">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            VERIFIED
          </span>
        </div>

        <div className="avatar-frame">
          <img src="/logo.png" alt="Sakibul Islam" />
          <div className="avatar-scanline" aria-hidden="true" />
          <span className="corner-reticle tl" aria-hidden="true" />
          <span className="corner-reticle tr" aria-hidden="true" />
          <span className="corner-reticle bl" aria-hidden="true" />
          <span className="corner-reticle br" aria-hidden="true" />
        </div>

        <div className="identity-card-footer">
          <div className="identity-meta-row">
            <div className="identity-meta">
              <span className="identity-name">Sakibul Islam</span>
              <span className="identity-role">Backend &amp; AI Systems</span>
            </div>
            <button
              type="button"
              onClick={copyIdentity}
              className="identity-hash-btn"
              title="Copy developer email"
            >
              {copiedHash ? "COPIED ✓" : "0x5A4B...1B08"}
            </button>
          </div>
          <span className="avatar-badge">
            <span className="badge-dot" />
            Available for roles
          </span>
        </div>
      </div>
    </div>
  );
}

/* ── 2. Protocol Ticker Marquee ── */
export function ProtocolTicker({ skills }: { skills: SkillItem[] }) {
  const items = [
    ...skills.map((s) => s.name),
    "API Architecture",
    "Applied AI",
    "Distributed Systems",
    "Open For Roles",
  ];

  return (
    <div className="protocol-ticker" aria-label="Core technology stack stream">
      <div className="ticker-track">
        {[...items, ...items].map((label, i) => (
          <span key={`${label}-${i}`} className="ticker-item">
            <span className="ticker-dot" aria-hidden="true" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ── 3. Filterable Projects Explorer with Quick Inspect Modal ── */
const CATEGORIES = [
  { id: "all", label: "All Builds" },
  { id: "backend", label: "Backend & Microservices" },
  { id: "ai", label: "AI & Full-Stack" },
  { id: "frontend", label: "React & Social" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

function matchesCategory(project: ProjectItem, cat: CategoryId): boolean {
  if (cat === "all") return true;
  const hay = `${project.title} ${project.subtitle} ${project.tags.join(" ")}`.toLowerCase();
  if (cat === "backend") {
    return (
      hay.includes("microservice") ||
      hay.includes("node.js") ||
      hay.includes("kong") ||
      hay.includes("mongodb")
    );
  }
  if (cat === "ai") {
    return hay.includes("ai") || hay.includes("full stack") || hay.includes("next.js");
  }
  if (cat === "frontend") {
    return hay.includes("react") || hay.includes("firebase") || hay.includes("next.js");
  }
  return true;
}

export function ProjectsExplorer({ projects }: { projects: ProjectItem[] }) {
  const [activeCat, setActiveCat] = useState<CategoryId>("all");
  const [inspected, setInspected] = useState<ProjectItem | null>(null);

  const filtered = projects.filter((p) => matchesCategory(p, activeCat));

  return (
    <>
      <div className="projects-toolbar">
        <div className="filter-pills" role="tablist" aria-label="Filter projects">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCat === cat.id}
              className={`filter-pill ${activeCat === cat.id ? "is-active" : ""}`}
              onClick={() => setActiveCat(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <span className="projects-count">
          SHOWING {filtered.length} / {projects.length} BUILDS
        </span>
      </div>

      <div className="projects-grid" id="projectsContainer">
        {filtered.map((project, index) => (
          <article key={project.title} className="project-card">
            <div className="project-img-wrap">
              <img src={project.image} alt={project.title} loading="lazy" />
              <div className="project-img-scrim" aria-hidden="true" />
              <span className="project-index-badge">
                BUILD_0{index + 1}
              </span>
              <button
                type="button"
                className="project-inspect-btn"
                onClick={() => setInspected(project)}
              >
                <i className="fa-solid fa-expand" aria-hidden="true" />
                <span>Inspect</span>
              </button>
            </div>

            <div className="project-body">
              <div className="project-title-row">
                <h3>{project.title}</h3>
                <span className="project-status-dot" aria-hidden="true" />
              </div>
              <div className="project-subtitle">{project.subtitle}</div>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="project-tag">
                    #{tag}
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
                      <span>{action.label}</span>
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span
                      key={action.label}
                      className="project-action is-disabled"
                      aria-disabled="true"
                    >
                      <span>{action.label}</span>
                      <i className="fa-solid fa-lock" aria-hidden="true" />
                    </span>
                  ),
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {inspected && (
        <div
          className="connect-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-modal-title"
          onClick={() => setInspected(null)}
        >
          <div
            className="connect-modal inspect-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="connect-modal-header">
              <div>
                <span className="connect-modal-eyebrow">
                  DEPLOYMENT SPEC // VERIFIED
                </span>
                <h2 id="inspect-modal-title">{inspected.title}</h2>
              </div>
              <button
                type="button"
                className="connect-close"
                aria-label="Close specification modal"
                onClick={() => setInspected(null)}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>

            <div className="inspect-img-wrap">
              <img src={inspected.image} alt={inspected.title} />
            </div>

            <p className="inspect-subtitle">{inspected.subtitle}</p>
            <p className="inspect-desc">{inspected.description}</p>

            <div className="inspect-tags">
              {inspected.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="project-actions">
              {inspected.actions.map((action) =>
                action.href ? (
                  <a
                    key={action.label}
                    className="project-action"
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{action.label}</span>
                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <span
                    key={action.label}
                    className="project-action is-disabled"
                    aria-disabled="true"
                  >
                    <span>{action.label}</span>
                    <i className="fa-solid fa-lock" aria-hidden="true" />
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ── 4. Interactive Web3 Node Console ── */
interface ConsoleLine {
  type: "cmd" | "out" | "accent";
  text: string;
}

const PRESET_COMMANDS = ["whoami", "stack", "deployments", "contact", "status"];

export function NodeConsole({
  skills,
  projects,
}: {
  skills: SkillItem[];
  projects: ProjectItem[];
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<ConsoleLine[]>([
    {
      type: "accent",
      text: "SAKIBUL.DEV NODE CONSOLE v2.0 // Type 'help' or click a command below.",
    },
    {
      type: "out",
      text: "STATUS: MAINNET ONLINE | LOCATION: Bogura, Bangladesh (UTC+6) | OPEN FOR ROLES",
    },
  ]);

  const executeCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([
        {
          type: "accent",
          text: "Console cleared. Type 'help' or select a quick command.",
        },
      ]);
      return;
    }

    const next: ConsoleLine[] = [{ type: "cmd", text: `$ ${cmd}` }];

    if (cmd === "help") {
      next.push({
        type: "out",
        text: "Available commands: whoami, stack, deployments, status, contact, clear",
      });
    } else if (cmd === "whoami") {
      next.push({
        type: "out",
        text: "Sakibul Islam — Backend-Focused Full-Stack Developer specializing in scalable backend architecture, API design, microservices, and applied AI integration.",
      });
    } else if (cmd === "stack") {
      next.push({
        type: "out",
        text: `Loaded ${skills.length} modules: ${skills.map((s) => s.name).join(" • ")}`,
      });
    } else if (cmd === "deployments" || cmd === "projects") {
      projects.forEach((p, idx) => {
        next.push({
          type: "out",
          text: `[0${idx + 1}] ${p.title} — ${p.subtitle}`,
        });
      });
    } else if (cmd === "status") {
      next.push({
        type: "accent",
        text: "● ONLINE — Available for Backend, Full-Stack, and Applied AI engineering roles.",
      });
    } else if (cmd === "contact") {
      next.push({
        type: "out",
        text: "Email: isakibul108@gmail.com | GitHub: github.com/isakibul | LinkedIn: linkedin.com/in/isakibul",
      });
    } else {
      next.push({
        type: "out",
        text: `Command not found: '${cmd}'. Try 'help', 'whoami', 'stack', 'deployments', or 'contact'.`,
      });
    }

    setHistory((prev) => [...prev.slice(-10), ...next]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  return (
    <div className="console-card">
      <div className="console-topbar">
        <div className="console-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
        </div>
        <span className="console-title">sakibul@mainnet:~</span>
        <span className="console-badge">INTERACTIVE CLI</span>
      </div>

      <div className="console-presets" aria-label="Quick console commands">
        {PRESET_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="console-preset-btn"
            onClick={() => executeCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
        <button
          type="button"
          className="console-preset-btn is-muted"
          onClick={() => executeCommand("clear")}
        >
          clear
        </button>
      </div>

      <div className="console-output" role="log" aria-live="polite">
        {history.map((line, i) => (
          <div key={i} className={`console-line is-${line.type}`}>
            {line.text}
          </div>
        ))}
      </div>

      <form className="console-input-row" onSubmit={handleSubmit}>
        <span className="console-prompt" aria-hidden="true">
          sakibul@node:~$
        </span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command (e.g. whoami, stack, deployments)..."
          className="console-input"
          aria-label="Node console command input"
        />
        <button type="submit" className="console-run-btn">
          RUN
        </button>
      </form>
    </div>
  );
}
