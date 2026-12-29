"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Icon } from "@/app/components/Icon";
import { CommandPalette } from "@/app/components/CommandPalette";
import type { ProjectItem } from "@/app/components/ProjectsExplorer";

const NAV_ITEMS = [
  { id: "about", label: "About", shortLabel: "About", icon: "layer-group" },
  { id: "projects", label: "Projects", shortLabel: "Projects", icon: "rocket" },
  { id: "stack", label: "Stack", shortLabel: "Stack", icon: "microchip" },
  { id: "console", label: "Console", shortLabel: "CLI", icon: "terminal" },
];

export function Navbar({ projects }: { projects: ProjectItem[] }) {
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
        return;
      }
      if (
        e.key === "/" &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setCmdOpen(true);
      }
    };

    const onCustomOpen = () => setCmdOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const visible = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target.id);
          } else {
            visible.delete(entry.target.id);
          }
        }

        if (window.scrollY < 100) {
          setActiveId("top");
          return;
        }

        const active = sectionIds.find((id) => visible.has(id));
        if (active) setActiveId(active);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav className="site-nav" aria-label="Primary navigation">
        <div className="site-nav-inner">
          <a href="#top" className="nav-brand">
            <span className="nav-brand-logo-wrap" aria-hidden="true">
              <Image
                src="/logo.png"
                alt=""
                width={24}
                height={24}
                className="nav-brand-logo"
                priority
                unoptimized
              />
            </span>
            <span className="nav-brand-text">
              isakibul<span className="nav-brand-dot">.</span>
            </span>
          </a>

          <div className="nav-right-group">
            <div className="nav-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`nav-link ${activeId === item.id ? "is-active" : ""}`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              className="nav-search-btn"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick search"
            >
              <Icon name="search" />
              <kbd>⌘K</kbd>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-tabs" aria-label="Mobile navigation">
        <a
          href="#top"
          onClick={() => setActiveId("top")}
          className={`mobile-tab-item ${activeId === "top" ? "is-active" : ""}`}
        >
          <Icon name="house" />
          <span>Home</span>
        </a>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveId(item.id)}
            className={`mobile-tab-item ${activeId === item.id ? "is-active" : ""}`}
            aria-current={activeId === item.id ? "page" : undefined}
          >
            <Icon name={item.icon} />
            <span>{item.shortLabel}</span>
          </a>
        ))}
      </nav>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        projects={projects}
      />
    </>
  );
}
