"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const TAGLINE = "From the Shadows, Art Awakens";

export default function Hero() {
  const [chars, setChars] = useState<string[]>([]);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < TAGLINE.length) {
        setChars((prev) => [...prev, TAGLINE[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [started]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ zIndex: 2 }}
    >
      {/* Eyebrow */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mb-8 text-xs tracking-[0.3em] uppercase"
        style={{ fontFamily: "var(--font-mono)", color: "#9D5FFF" }}
      >
        Dark Anime Illustration
      </motion.p>

      {/* Title with glitch */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 1 }}
        className="relative mb-4 font-black leading-none select-none"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "clamp(3.5rem, 9vw, 8rem)",
          letterSpacing: "0.05em",
          color: "#E8E8F0",
          textShadow:
            "0 0 40px rgba(123,47,255,0.4), 0 0 80px rgba(26,110,255,0.2)",
        }}
      >
        <GlitchText text="KURAI" />
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mb-12 font-light tracking-[0.15em]"
        style={{
          fontFamily: "var(--font-rajdhani)",
          fontSize: "clamp(1rem, 2.5vw, 1.5rem)",
          color: "#6B6B8A",
          minHeight: "2em",
        }}
      >
        {chars.map((ch, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: "inline-block" }}
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
      </motion.p>

      {/* CTA button */}
      <motion.a
        href="#gallery"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="group relative inline-flex items-center gap-3 overflow-hidden px-10 py-4"
        style={{
          border: "1px solid #7B2FFF",
          color: "#E8E8F0",
          fontFamily: "var(--font-rajdhani)",
          fontSize: "1.1rem",
          fontWeight: 600,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          textDecoration: "none",
        }}
        whileHover={{ boxShadow: "0 0 30px rgba(123,47,255,0.5), 0 0 60px rgba(26,110,255,0.2)" }}
      >
        <motion.span
          className="absolute inset-0"
          style={{
            background: "linear-gradient(135deg, #7B2FFF, #1A6EFF)",
            x: "-105%",
          }}
          whileHover={{ x: 0 }}
          transition={{ duration: 0.4 }}
        />
        <span className="relative z-10">Enter the Realm</span>
        <motion.svg
          className="relative z-10"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          whileHover={{ x: 4 }}
          transition={{ duration: 0.3 }}
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </motion.svg>
      </motion.a>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-[0.65rem] tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-mono)", color: "#6B6B8A" }}
        >
          Scroll
        </span>
        <div
          className="w-px bg-gradient-to-b from-[#7B2FFF] to-transparent"
          style={{ height: 60, animation: "scrollPulse 2s ease-in-out infinite" }}
        />
      </motion.div>
    </section>
  );
}

function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block">
      {text}
      {/* Glitch layers */}
      <span
        aria-hidden
        className="absolute inset-0 animate-[glitch1_4s_infinite]"
        style={{ color: "#00D4FF", clipPath: "polygon(0 0, 100% 0, 100% 33%, 0 33%)" }}
      >
        {text}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 animate-[glitch2_4s_infinite]"
        style={{ color: "#7B2FFF", clipPath: "polygon(0 66%, 100% 66%, 100% 100%, 0 100%)" }}
      >
        {text}
      </span>
    </span>
  );
}
