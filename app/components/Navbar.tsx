"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Icon } from "@/app/components/Icon";

const EMAIL = "isakibul108@gmail.com";

const NAV_ITEMS = [
  { id: "top", idx: "00", label: "Overview", shortLabel: "Home", icon: "house" },
  { id: "architecture", idx: "01", label: "Protocols", shortLabel: "Focus", icon: "layer-group" },
  { id: "about", idx: "02", label: "Stack", shortLabel: "Stack", icon: "microchip" },
  { id: "projects", idx: "03", label: "Deployments", shortLabel: "Builds", icon: "rocket" },
  { id: "console", idx: "04", label: "Console", shortLabel: "CLI", icon: "terminal" },
];

export function Navbar() {
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    if (!modalOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.filter((item) => item.id !== "top").map(
      (item) => item.id,
    );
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
        if (active) {
          setActiveId(active);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  return (
    <>
      <nav className="site-nav" aria-label="Primary navigation">
        <div className="site-nav-inner">
          <a href="#top" className="nav-brand">
            <span className="nav-brand-hex" aria-hidden="true">
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                className="nav-brand-logo"
                priority
                unoptimized
              />
            </span>
            <span className="nav-brand-text">isakibul</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setActiveId(item.id)}
                className={`nav-link ${activeId === item.id ? "is-active" : ""}`}
              >
                <span className="nav-link-idx">{item.idx}</span>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-right">
            <button
              type="button"
              className="btn-connect"
              onClick={() => setModalOpen(true)}
            >
              <Icon name="bolt" />
              <span>Connect</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-bottom-tabs" aria-label="Mobile navigation">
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

      {modalOpen && (
        <div
          className="connect-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-modal-title"
          data-lenis-prevent
          onClick={() => setModalOpen(false)}
        >
          <div className="connect-modal" onClick={(e) => e.stopPropagation()}>
            <div className="connect-modal-header">
              <h2 id="connect-modal-title">Connect with Sakibul</h2>
              <button
                type="button"
                className="connect-close"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                <Icon name="xmark" />
              </button>
            </div>

            <p className="connect-modal-desc">
              Choose a verified channel to reach out for backend, full-stack, or
              AI engineering roles.
            </p>

            <div className="connect-list">
              <a
                href="https://wa.me/8801780775100"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-option"
              >
                <span className="connect-option-icon is-emerald">
                  <Icon name="whatsapp" />
                </span>
                <span className="connect-option-body">
                  <strong>WhatsApp Direct</strong>
                  <span>Fastest response channel</span>
                </span>
                <span className="connect-option-tag">LIVE</span>
              </a>

              <button
                type="button"
                className="connect-option"
                onClick={handleCopyEmail}
              >
                <span className="connect-option-icon is-cyan">
                  <Icon name="envelope" />
                </span>
                <span className="connect-option-body">
                  <strong>{EMAIL}</strong>
                  <span>
                    {copied ? "Copied to clipboard!" : "Click to copy address"}
                  </span>
                </span>
                <span
                  className={`connect-option-tag ${copied ? "is-copied" : ""}`}
                >
                  {copied ? "COPIED" : "COPY"}
                </span>
              </button>

              <a
                href="https://github.com/isakibul"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-option"
              >
                <span className="connect-option-icon is-violet">
                  <Icon name="github" />
                </span>
                <span className="connect-option-body">
                  <strong>GitHub</strong>
                  <span>github.com/isakibul</span>
                </span>
                <Icon
                  name="arrow-up-right-from-square"
                  className="connect-option-arrow"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/isakibul/"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-option"
              >
                <span className="connect-option-icon is-blue">
                  <Icon name="linkedin-in" />
                </span>
                <span className="connect-option-body">
                  <strong>LinkedIn</strong>
                  <span>linkedin.com/in/isakibul</span>
                </span>
                <Icon
                  name="arrow-up-right-from-square"
                  className="connect-option-arrow"
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
