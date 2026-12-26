"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const EMAIL = "isakibul108@gmail.com";

const NAV_ITEMS = [
  { id: "top", idx: "00", label: "Overview", shortLabel: "Home", icon: "fa-solid fa-house" },
  { id: "architecture", idx: "01", label: "Protocols", shortLabel: "Focus", icon: "fa-solid fa-layer-group" },
  { id: "about", idx: "02", label: "Stack", shortLabel: "Stack", icon: "fa-solid fa-microchip" },
  { id: "projects", idx: "03", label: "Deployments", shortLabel: "Builds", icon: "fa-solid fa-rocket" },
  { id: "console", idx: "04", label: "Console", shortLabel: "CLI", icon: "fa-solid fa-terminal" },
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

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;

      if (window.scrollY < 100) {
        setActiveId("top");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? "top");
        return;
      }

      const triggerY = Math.min(window.innerHeight * 0.35, 240);
      let current = "top";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }

      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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
              />
            </span>
            <span className="nav-brand-text">
              isakibul
            </span>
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
              <i className="fa-solid fa-bolt" aria-hidden="true" />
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
            <i className={item.icon} aria-hidden="true" />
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
                <i className="fa-solid fa-xmark" aria-hidden="true" />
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
                  <i className="fa-brands fa-whatsapp" aria-hidden="true" />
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
                  <i className="fa-solid fa-envelope" aria-hidden="true" />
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
                  <i className="fa-brands fa-github" aria-hidden="true" />
                </span>
                <span className="connect-option-body">
                  <strong>GitHub</strong>
                  <span>github.com/isakibul</span>
                </span>
                <i
                  className="fa-solid fa-arrow-up-right-from-square connect-option-arrow"
                  aria-hidden="true"
                />
              </a>

              <a
                href="https://www.linkedin.com/in/isakibul/"
                target="_blank"
                rel="noopener noreferrer"
                className="connect-option"
              >
                <span className="connect-option-icon is-blue">
                  <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
                </span>
                <span className="connect-option-body">
                  <strong>LinkedIn</strong>
                  <span>linkedin.com/in/isakibul</span>
                </span>
                <i
                  className="fa-solid fa-arrow-up-right-from-square connect-option-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
