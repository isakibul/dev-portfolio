"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Icon } from "@/app/components/Icon";

const NAV_ITEMS = [
  { id: "about", label: "About", shortLabel: "About", icon: "layer-group" },
  { id: "projects", label: "Projects", shortLabel: "Projects", icon: "rocket" },
  { id: "stack", label: "Stack", shortLabel: "Stack", icon: "microchip" },
  { id: "experience", label: "Experience", shortLabel: "Exp", icon: "code" },
  { id: "console", label: "Console", shortLabel: "CLI", icon: "terminal" },
];

export function Navbar() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const current =
      document.documentElement.getAttribute("data-theme") === "light"
        ? "light"
        : "dark";
    setTheme(current);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage errors
    }
  };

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
              className="nav-theme-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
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
        {NAV_ITEMS.filter((item) => item.id !== "experience").map((item) => (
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
    </>
  );
}
