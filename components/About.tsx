"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const skills = [
  "Dark Anime",
  "Urban Fantasy",
  "Supernatural Action",
  "Character Design",
  "Scene Composition",
  "Digital Illustration",
];

const stats = [
  { num: "200+", label: "Works" },
  { num: "6yr", label: "Experience" },
  { num: "50+", label: "Commissions" },
  { num: "12k", label: "Followers" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-32 px-6 max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center"
      style={{ zIndex: 2, position: "relative" }}
    >
      {/* Visual */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9 }}
      >
        {/* Portrait placeholder */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            aspectRatio: "3/4",
            border: "1px solid rgba(123,47,255,0.3)",
            background: "radial-gradient(ellipse at 50% 40%, #2D0A55, #0B0B0F)",
          }}
        >
          <svg width="100%" height="100%" viewBox="0 0 400 540" xmlns="http://www.w3.org/2000/svg">
            <rect x="40" y="100" width="60" height="80" rx="4" fill="rgba(123,47,255,0.12)" stroke="rgba(123,47,255,0.3)" strokeWidth="1" transform="rotate(-8 40 100)"/>
            <rect x="300" y="80" width="50" height="65" rx="4" fill="rgba(26,110,255,0.1)" stroke="rgba(26,110,255,0.25)" strokeWidth="1" transform="rotate(10 300 80)"/>
            <rect x="60" y="350" width="45" height="55" rx="4" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.2)" strokeWidth="1" transform="rotate(-5 60 350)"/>
            <ellipse cx="200" cy="480" rx="100" ry="25" fill="rgba(0,0,0,0.7)"/>
            <rect x="155" y="260" width="90" height="220" rx="10" fill="#1A0835"/>
            <ellipse cx="200" cy="245" rx="60" ry="70" fill="#220E40"/>
            <rect x="230" y="320" width="80" height="18" rx="9" fill="#1A0835" transform="rotate(-20 230 320)"/>
            <circle cx="310" cy="350" r="25" fill="rgba(255,255,200,0.06)"/>
            <circle cx="100" cy="50" r="2" fill="rgba(255,255,255,0.4)"/>
            <circle cx="320" cy="160" r="1.5" fill="rgba(123,47,255,0.6)"/>
            <circle cx="350" cy="300" r="2" fill="rgba(0,212,255,0.5)"/>
            <text x="100" y="530" fontFamily="monospace" fontSize="9" fill="rgba(232,232,240,0.1)" letterSpacing="4">ARTIST · 暗闇</text>
          </svg>
          {/* Double border offset */}
          <div
            className="absolute pointer-events-none"
            style={{
              inset: "-1px",
              border: "1px solid rgba(0,212,255,0.15)",
              transform: "translate(12px, 12px)",
            }}
          />
          {/* Inner glow overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(135deg, rgba(123,47,255,0.12), rgba(26,110,255,0.08), rgba(0,212,255,0.04))" }}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mt-4">
          {stats.map((s) => (
            <motion.div
              key={s.label}
              className="text-center py-4"
              style={{
                border: "1px solid rgba(123,47,255,0.2)",
                background: "rgba(123,47,255,0.04)",
              }}
              whileHover={{ background: "rgba(123,47,255,0.1)", borderColor: "rgba(123,47,255,0.4)" }}
              transition={{ duration: 0.2 }}
            >
              <span
                className="block font-black"
                style={{
                  fontFamily: "var(--font-cinzel)",
                  fontSize: "2rem",
                  color: "#9D5FFF",
                  textShadow: "0 0 20px rgba(123,47,255,0.5)",
                }}
              >
                {s.num}
              </span>
              <span
                className="text-xs tracking-[0.15em] uppercase"
                style={{ color: "#6B6B8A" }}
              >
                {s.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.2 }}
      >
        <h2
          className="mb-8 leading-tight"
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 700,
            color: "#E8E8F0",
            textShadow: "0 0 30px rgba(123,47,255,0.3)",
          }}
        >
          Where{" "}
          <em
            style={{ fontStyle: "normal", color: "#9D5FFF" }}
          >
            Darkness
          </em>
          <br />
          Becomes Art
        </h2>

        {[
          "I craft illustrations that live between worlds — the urban streets bleeding into supernatural dimensions, figures carrying weight beyond the physical, shadows with intention and memory.",
          "My work draws from anime's expressive power, merging it with the grit of urban environments and the pull of the occult. Each piece is a frame from a story that hasn't been told yet.",
          "Currently available for select character commissions, cover art, and world-building visual development.",
        ].map((p, i) => (
          <motion.p
            key={i}
            className="mb-6 leading-relaxed"
            style={{
              fontSize: "1.1rem",
              fontWeight: 300,
              color: "rgba(232,232,240,0.65)",
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 + i * 0.15 }}
          >
            {p}
          </motion.p>
        ))}

        <motion.div
          className="flex flex-wrap gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          {skills.map((skill) => (
            <motion.span
              key={skill}
              className="px-4 py-1.5"
              style={{
                border: "1px solid rgba(0,212,255,0.3)",
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                color: "#00D4FF",
                textTransform: "uppercase",
                background: "rgba(0,212,255,0.04)",
              }}
              whileHover={{
                background: "rgba(0,212,255,0.1)",
                boxShadow: "0 0 15px rgba(0,212,255,0.2)",
              }}
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
