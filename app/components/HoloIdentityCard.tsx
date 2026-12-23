"use client";

import { useState, useRef } from "react";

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
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(34, 197, 94, 0.24), transparent 58%)`,
          }}
        />

        <div className="identity-card-top">
          <span className="identity-chip">#001</span>
          <span className="identity-verified">
            <i className="fa-solid fa-shield-halved" aria-hidden="true" />
            VERIFIED
          </span>
        </div>

        <div className="avatar-frame">
          <img
            src="/isakibull%20-%20full%20stack%20developer.png"
            alt="Sakibul Islam"
          />
          <div className="avatar-scanline" aria-hidden="true" />
          <span className="corner-reticle tl" aria-hidden="true" />
          <span className="corner-reticle tr" aria-hidden="true" />
          <span className="corner-reticle bl" aria-hidden="true" />
          <span className="corner-reticle br" aria-hidden="true" />
        </div>

        <div className="identity-card-footer">
          <div className="identity-meta-row">
            <span className="identity-name">Sakibul Islam</span>
            <button
              type="button"
              onClick={copyIdentity}
              className="identity-hash-btn"
              title="Copy developer email"
            >
              {copiedHash ? "COPIED ✓" : "0x5A4B...1B08"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
