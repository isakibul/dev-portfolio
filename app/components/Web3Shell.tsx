"use client";

import { useState, useEffect } from "react";

const EMAIL = "isakibul108@gmail.com";

const NAV_ITEMS = [
  { id: "top", idx: "00", label: "Overview" },
  { id: "architecture", idx: "01", label: "Protocols" },
  { id: "about", idx: "02", label: "Stack" },
  { id: "projects", idx: "03", label: "Deployments" },
  { id: "console", idx: "04", label: "Console" },
];

export function CursorGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      className="cursor-spotlight"
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 240}px, ${pos.y - 240}px, 0)`,
      }}
    />
  );
}

export function Web3Navbar() {
  const [modalOpen, setModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    sections.forEach((sec) => observer.observe(sec));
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
      <nav className="web3-nav" aria-label="Primary navigation">
        <div className="web3-nav-inner">
          <a href="#top" className="nav-brand">
            <span className="nav-brand-hex" aria-hidden="true">
              <i className="fa-solid fa-cube" />
            </span>
            <span className="nav-brand-text">
              sakibul<span className="nav-brand-accent">.dev</span>
            </span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeId === item.id ? "is-active" : ""}`}
              >
                <span className="nav-link-idx">{item.idx}</span>
                {item.label}
              </a>
            ))}
          </div>

          <div className="nav-right">
            <span className="network-pill" title="Open to new opportunities">
              <span className="status-dot" />
              <span className="network-pill-text">MAINNET // OPEN</span>
            </span>
            <button
              type="button"
              className="btn-connect"
              onClick={() => setModalOpen(true)}
            >
              <i className="fa-solid fa-bolt" aria-hidden="true" />
              <span>Connect</span>
            </button>
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              <i
                className={mobileMenuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="nav-mobile-drawer">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-mobile-link ${activeId === item.id ? "is-active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="nav-link-idx">{item.idx}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        )}
      </nav>

      {modalOpen && (
        <div
          className="connect-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="connect-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div className="connect-modal" onClick={(e) => e.stopPropagation()}>
            <div className="connect-modal-header">
              <div>
                <span className="connect-modal-eyebrow">
                  DIRECT SIGNAL // 0xSAKI...1B08
                </span>
                <h2 id="connect-modal-title">Connect with Sakibul</h2>
              </div>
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

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`copy-chip ${copied ? "is-copied" : ""}`}
      aria-label="Copy email address"
    >
      <i
        className={copied ? "fa-solid fa-check" : "fa-regular fa-copy"}
        aria-hidden="true"
      />
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
