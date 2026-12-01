"use client";

import { useState, useEffect } from "react";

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
