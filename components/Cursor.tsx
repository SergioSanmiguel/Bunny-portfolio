"use client";

import { useEffect, useRef, useState } from "react";

interface TrailPoint {
  x: number;
  y: number;
}

export default function Cursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  const TRAIL_COUNT = 8;
  const mousePos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const trails = useRef<TrailPoint[]>(
    Array.from({ length: TRAIL_COUNT }, () => ({ x: 0, y: 0 }))
  );
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (mainRef.current) {
        mainRef.current.style.left = `${e.clientX}px`;
        mainRef.current.style.top = `${e.clientY}px`;
      }
    };

    const animate = () => {
      // Smooth dot follow
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.15;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.left = `${dotPos.current.x}px`;
        dotRef.current.style.top = `${dotPos.current.y}px`;
      }

      // Trail chain
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const prev =
          i === 0 ? dotPos.current : trails.current[i - 1];
        trails.current[i].x += (prev.x - trails.current[i].x) * 0.3;
        trails.current[i].y += (prev.y - trails.current[i].y) * 0.3;

        const el = trailRefs.current[i];
        if (el) {
          const age = (TRAIL_COUNT - i) / TRAIL_COUNT;
          const size = age * 5;
          el.style.left = `${trails.current[i].x}px`;
          el.style.top = `${trails.current[i].y}px`;
          el.style.width = `${size}px`;
          el.style.height = `${size}px`;
          el.style.background = `rgba(123,47,255,${age * 0.5})`;
          el.style.boxShadow = `0 0 ${size * 2}px rgba(123,47,255,${age * 0.3})`;
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    // Energy burst on click
    const onClick = (e: MouseEvent) => {
      const burst = document.createElement("div");
      burst.style.cssText = `
        position:fixed;
        left:${e.clientX}px;
        top:${e.clientY}px;
        width:6px;height:6px;
        border-radius:50%;
        border:2px solid rgba(123,47,255,0.8);
        pointer-events:none;
        z-index:9997;
        animation:energyRing .6s ease-out forwards;
      `;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 700);
    };

    // Hover detection
    const addHoverListeners = () => {
      document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovering(true));
        el.addEventListener("mouseleave", () => setIsHovering(false));
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("click", onClick);
    rafRef.current = requestAnimationFrame(animate);

    // Re-attach on DOM changes (for dynamic content)
    const obs = new MutationObserver(addHoverListeners);
    obs.observe(document.body, { childList: true, subtree: true });
    addHoverListeners();

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(rafRef.current);
      obs.disconnect();
    };
  }, []);

  return (
    <>
      {/* Main ring */}
      <div
        ref={mainRef}
        style={{
          position: "fixed",
          width: isHovering ? "44px" : "16px",
          height: isHovering ? "44px" : "16px",
          background: isHovering
            ? "rgba(0,212,255,0.06)"
            : "rgba(123,47,255,0.12)",
          border: `1.5px solid ${isHovering ? "#00D4FF" : "#9D5FFF"}`,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%,-50%)",
          transition: "width .2s, height .2s, background .2s, border-color .2s",
          boxShadow: isHovering
            ? "0 0 20px #00D4FF, 0 0 40px rgba(0,212,255,0.3)"
            : "0 0 12px #7B2FFF, 0 0 24px rgba(123,47,255,0.3)",
          mixBlendMode: "screen",
        }}
      />

      {/* Inner dot */}
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          width: "4px",
          height: "4px",
          background: "#9D5FFF",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 10000,
          transform: "translate(-50%,-50%)",
          boxShadow: "0 0 6px #7B2FFF",
        }}
      />

      {/* Trail particles */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          style={{
            position: "fixed",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 9998,
            transform: "translate(-50%,-50%)",
          }}
        />
      ))}
    </>
  );
}
