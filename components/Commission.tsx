"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const commTypes = ["Character Bust", "Full Illustration", "Scene / Cover Art"];

export default function Commission() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="commission"
      className="py-32 px-6 flex items-center justify-center"
      style={{ minHeight: "70vh", zIndex: 2, position: "relative" }}
    >
      <motion.div
        ref={ref}
        className="relative max-w-xl w-full text-center overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9 }}
        style={{
          padding: "clamp(2rem, 5vw, 4rem)",
          border: "1px solid rgba(123,47,255,0.35)",
          background: "rgba(18,18,26,0.8)",
          backdropFilter: "blur(20px)",
        }}
      >
        {/* Rotating energy ring */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "-50%", left: "-50%",
            width: "200%", height: "200%",
            background: "conic-gradient(transparent 0deg, rgba(123,47,255,0.06) 60deg, transparent 120deg)",
            animation: "cardSpin 8s linear infinite",
          }}
        />
        {/* Inner border */}
        <div
          className="absolute inset-px pointer-events-none"
          style={{ border: "1px solid rgba(0,212,255,0.08)" }}
        />

        {/* Icon */}
        <motion.span
          className="block text-5xl mb-6 select-none"
          style={{ position: "relative", zIndex: 1 }}
          animate={{ scale: [1, 1.12, 1], filter: ["drop-shadow(0 0 8px rgba(123,47,255,0.5))", "drop-shadow(0 0 20px rgba(123,47,255,0.9))", "drop-shadow(0 0 8px rgba(123,47,255,0.5))"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          ⚡
        </motion.span>

        <h2
          className="relative z-10 mb-4"
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "clamp(1.5rem, 3vw, 2.4rem)",
            fontWeight: 700,
            color: "#E8E8F0",
            textShadow: "0 0 30px rgba(123,47,255,0.4)",
          }}
        >
          Summon Your Custom Illustration
        </h2>

        <p
          className="relative z-10 mb-8 leading-relaxed"
          style={{
            fontSize: "1.05rem",
            fontWeight: 300,
            color: "rgba(232,232,240,0.6)",
          }}
        >
          Bring your character, story, or vision into the shadow realm. I work
          closely with each client to craft something that feels genuinely alive.
        </p>

        {/* Commission types */}
        <div className="relative z-10 flex flex-wrap justify-center gap-3 mb-10">
          {commTypes.map((t) => (
            <span
              key={t}
              className="px-4 py-2"
              style={{
                background: "rgba(123,47,255,0.12)",
                border: "1px solid rgba(123,47,255,0.3)",
                fontFamily: "var(--font-rajdhani)",
                fontSize: "0.85rem",
                letterSpacing: "0.1em",
                color: "#9D5FFF",
                fontWeight: 500,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="mailto:commission@kurai.art"
          className="relative z-10 inline-flex items-center gap-3 overflow-hidden"
          style={{
            padding: "1.1rem 3rem",
            background: "linear-gradient(135deg, #7B2FFF, #1A6EFF)",
            color: "#E8E8F0",
            fontFamily: "var(--font-rajdhani)",
            fontSize: "1.1rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
          whileHover={{
            boxShadow: "0 0 40px rgba(123,47,255,0.6), 0 0 80px rgba(26,110,255,0.3)",
            y: -2,
          }}
          transition={{ duration: 0.2 }}
        >
          <span>Open a Portal</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
            <polyline points="22,6 12,12 2,6"/>
          </svg>
        </motion.a>
      </motion.div>
    </section>
  );
}
