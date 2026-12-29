"use client";

import { useState, useEffect } from "react";
import { Icon } from "@/app/components/Icon";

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

export function ProjectsExplorer({ projects }: { projects: ProjectItem[] }) {
  const [inspected, setInspected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!inspected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [inspected]);

  return (
    <>
      <div className="project-list" id="projectsContainer">
        {projects.map((project) => {
          const hasLive = project.actions.some(
            (a) => a.label === "Live Demo" && a.href,
          );
          return (
            <article key={project.title} className="project-row-card">
              <div className="project-row-main">
                <div className="project-row-head">
                  <h3>{project.title}</h3>
                  {hasLive && <span className="project-live-pill">Live</span>}
                </div>

                <p className="project-row-sub">{project.subtitle}</p>

                <div className="project-row-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={tag} className="project-row-tag-item">
                      {idx > 0 && (
                        <span className="project-tag-dot" aria-hidden="true">
                          ·
                        </span>
                      )}
                      {tag.toLowerCase()}
                    </span>
                  ))}
                </div>

                <div
                  className="project-row-actions"
                  aria-label={`${project.title} links`}
                >
                  {project.actions.map((action) =>
                    action.href ? (
                      <a
                        key={action.label}
                        className={`project-action-pill ${action.label === "Live Demo" ? "is-primary" : ""}`}
                        href={action.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{action.label}</span>
                        <Icon name="arrow-up-right-from-square" />
                      </a>
                    ) : null,
                  )}
                </div>
              </div>

              <button
                type="button"
                className="project-row-inspect"
                onClick={() => setInspected(project)}
                aria-label={`Inspect ${project.title}`}
                title="View details"
              >
                <Icon name="chevron-right" />
              </button>
            </article>
          );
        })}
      </div>

      {inspected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-modal-title"
          onClick={() => setInspected(null)}
        >
          <div
            className="detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="detail-modal-header">
              <div>
                <span className="detail-modal-eyebrow">PROJECT DETAILS</span>
                <h2 id="inspect-modal-title">{inspected.title}</h2>
              </div>
              <button
                type="button"
                className="detail-close-btn"
                aria-label="Close modal"
                onClick={() => setInspected(null)}
              >
                <Icon name="xmark" />
              </button>
            </div>

            <p className="detail-modal-sub">{inspected.subtitle}</p>
            <p className="detail-modal-desc">{inspected.description}</p>

            <div className="detail-modal-tags">
              {inspected.tags.map((tag) => (
                <span key={tag} className="stack-chip">
                  {tag}
                </span>
              ))}
            </div>

            <div className="project-row-actions">
              {inspected.actions.map((action) =>
                action.href ? (
                  <a
                    key={action.label}
                    className={`project-action-pill ${action.label === "Live Demo" ? "is-primary" : ""}`}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{action.label}</span>
                    <Icon name="arrow-up-right-from-square" />
                  </a>
                ) : null,
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
