"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const socials = ["Twitter", "Instagram", "ArtStation", "Pixiv"];

export default function FinalSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-40 px-6 flex flex-col items-center justify-center text-center"
      style={{ minHeight: "50vh", zIndex: 2, position: "relative" }}
    >
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(123,47,255,0.08), transparent)",
        }}
      />

      {/* Quote */}
      <motion.p
        className="relative z-10 max-w-2xl mb-12 leading-snug"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(1.5rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "0.08em",
          lineHeight: 1.3,
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2 }}
      >
        <motion.span
          initial={{ color: "rgba(232,232,240,0.08)" }}
          animate={inView ? { color: "rgba(232,232,240,0.72)" } : {}}
          transition={{ duration: 2, delay: 0.4 }}
        >
          Every Shadow Tells a Story.
        </motion.span>
      </motion.p>

      {/* Socials */}
      <motion.div
        className="relative z-10 flex flex-wrap items-center justify-center gap-6 mb-12"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        {socials.map((s, i) => (
          <span key={s} className="flex items-center gap-6">
            <a
              href="#"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                letterSpacing: "0.2em",
                color: "#6B6B8A",
                textDecoration: "none",
                textTransform: "uppercase",
                transition: "color 0.3s, text-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#9D5FFF";
                e.currentTarget.style.textShadow = "0 0 15px rgba(123,47,255,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#6B6B8A";
                e.currentTarget.style.textShadow = "none";
              }}
            >
              {s}
            </a>
            {i < socials.length - 1 && (
              <span style={{ width: 1, height: 20, background: "rgba(123,47,255,0.3)", display: "inline-block" }} />
            )}
          </span>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.p
        className="relative z-10"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          letterSpacing: "0.3em",
          color: "rgba(107,107,138,0.4)",
          textTransform: "uppercase",
        }}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        © 2025 KURAI — All Rights Reserved · 暗闇アート
      </motion.p>
    </section>
  );
}
