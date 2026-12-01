"use client";

import { useEffect, useRef } from "react";

const markDepth = 11;
const visibleFraction = 0.25;

export default function PortfolioMark() {
  const stageRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const orbit = orbitRef.current;
    const reducesMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!stage || !orbit || reducesMotion.matches || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= visibleFraction) orbit.classList.add("mark-entered");
      orbit.classList.toggle("mark-visible", entry.isIntersecting);
    }, { threshold: [0, visibleFraction] });

    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="site-panel mark-panel" aria-label="Símbolo Stephanto em grafite">
      <div ref={stageRef} className="mark-stage" aria-hidden="true">
        <div ref={orbitRef} className="mark-orbit">
          <div className="mark-sculpture">
            {Array.from({ length: markDepth }, (_, depth) => (
              <span key={depth} style={{ transform: `translateZ(${depth * 2}px)` }}>{'{S}'}</span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
