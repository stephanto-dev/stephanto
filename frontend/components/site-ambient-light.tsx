"use client";

import { useEffect, useRef } from "react";

const pointerMotion = "(hover: hover) and (prefers-reduced-motion: no-preference)";
const lightTravel = { x: 46, y: 24 };

export default function SiteAmbientLight() {
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const light = lightRef.current;
    const page = light?.parentElement;
    if (!light || !page) return;

    const motion = window.matchMedia(pointerMotion);

    const syncMotionWithVisibility = () => {
      light.toggleAttribute("data-motion-paused", document.hidden);
    };

    const resetLightPosition = () => {
      light.style.removeProperty("--light-x");
      light.style.removeProperty("--light-y");
    };

    const setLightPosition = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType === "touch") return;

      const bounds = light.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      if (y < -0.5 || y > 0.5) {
        resetLightPosition();
        return;
      }

      light.style.setProperty("--light-x", `${x * lightTravel.x}px`);
      light.style.setProperty("--light-y", `${y * lightTravel.y}px`);
    };

    page.addEventListener("pointermove", setLightPosition, { passive: true });
    page.addEventListener("pointerleave", resetLightPosition);
    motion.addEventListener("change", resetLightPosition);
    document.addEventListener("visibilitychange", syncMotionWithVisibility);
    syncMotionWithVisibility();
    return () => {
      page.removeEventListener("pointermove", setLightPosition);
      page.removeEventListener("pointerleave", resetLightPosition);
      motion.removeEventListener("change", resetLightPosition);
      document.removeEventListener("visibilitychange", syncMotionWithVisibility);
    };
  }, []);

  return (
    <div ref={lightRef} className="site-ambient-light" aria-hidden="true">
      <span className="site-ambient-pill" />
      <span className="site-ambient-pill" />
      <span className="site-ambient-pill" />
      <span className="site-ambient-pill" />
    </div>
  );
}
