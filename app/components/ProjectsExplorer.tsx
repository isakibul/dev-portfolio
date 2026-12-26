"use client";

import { useState, useEffect } from "react";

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

const CATEGORIES = [
  { id: "all", label: "All Builds" },
  { id: "backend", label: "Backend & Microservices" },
  { id: "ai", label: "AI & Full-Stack" },
  { id: "frontend", label: "React & Social" },
] as const;

type CategoryId = (typeof CATEGORIES)[number]["id"];

function matchesCategory(project: ProjectItem, cat: CategoryId): boolean {
  if (cat === "all") return true;
  const hay =
    `${project.title} ${project.subtitle} ${project.tags.join(" ")}`.toLowerCase();
  if (cat === "backend") {
    return (
      hay.includes("microservice") ||
      hay.includes("node.js") ||
      hay.includes("kong") ||
      hay.includes("mongodb")
    );
  }
  if (cat === "ai") {
    return (
      hay.includes("ai") || hay.includes("full stack") || hay.includes("next.js")
    );
  }
  if (cat === "frontend") {
    return (
      hay.includes("react") ||
      hay.includes("firebase") ||
      hay.includes("next.js")
    );
  }
  return true;
}

export function ProjectsExplorer({ projects }: { projects: ProjectItem[] }) {
  const [activeCat, setActiveCat] = useState<CategoryId>("all");
  const [inspected, setInspected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!inspected) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [inspected]);

  const filtered = projects.filter((p) => matchesCategory(p, activeCat));

  return (
    <>
      <div className="projects-toolbar">
        <div
          className="filter-pills"
          role="tablist"
          aria-label="Filter projects"
        >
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
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                data-parallax=""
                data-parallax-mode="media"
                data-parallax-speed="-0.07"
                data-parallax-max="22"
              />
              <div className="project-img-scrim" aria-hidden="true" />
              <span className="project-index-badge">BUILD_0{index + 1}</span>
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
                  DEPLOYMENT SPEC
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
