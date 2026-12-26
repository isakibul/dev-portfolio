"use client";

import { useEffect } from "react";

export function ParallaxController() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const isDesktop = window.innerWidth > 900;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const elements = document.querySelectorAll<HTMLElement>("[data-parallax]");

      elements.forEach((el) => {
        const desktopOnly = el.dataset.parallaxDesktop === "true";
        if (desktopOnly && !isDesktop) {
          el.style.setProperty("--parallax-y", "0px");
          return;
        }

        const speed = Number.parseFloat(el.dataset.parallaxSpeed ?? "0.1");
        const mode = el.dataset.parallaxMode ?? "element";
        const maxOffset = Number.parseFloat(el.dataset.parallaxMax ?? "60");

        let offset = 0;

        if (mode === "bg") {
          offset = scrollY * speed;
        } else {
          const rect = el.getBoundingClientRect();
          const elCenter = rect.top + rect.height / 2;
          const viewportCenter = vh / 2;
          const delta = elCenter - viewportCenter;
          offset = delta * speed;
        }

        if (offset > maxOffset) offset = maxOffset;
        if (offset < -maxOffset) offset = -maxOffset;

        el.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
      });
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        document
          .querySelectorAll<HTMLElement>("[data-parallax]")
          .forEach((el) => el.style.setProperty("--parallax-y", "0px"));
      } else {
        scheduleUpdate();
      }
    };

    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return null;
}
