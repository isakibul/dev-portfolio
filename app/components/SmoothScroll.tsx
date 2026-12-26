"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    // Keep native hardware-accelerated momentum scrolling on touch/mobile devices
    if (reducedMotion.matches || !finePointer.matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.1,
      smoothWheel: true,
    });

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      reducedMotion.removeEventListener("change", onMotionChange);
      lenis.destroy();
    };
  }, []);

  return null;
}
