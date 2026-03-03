"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5"
      animate={{
        backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
        backgroundColor: scrolled ? "rgba(11,11,15,0.85)" : "transparent",
        borderBottomColor: scrolled ? "rgba(123,47,255,0.12)" : "transparent",
      }}
      style={{
        borderBottom: "1px solid transparent",
        background: "linear-gradient(to bottom, rgba(11,11,15,0.8), transparent)",
      }}
      transition={{ duration: 0.3 }}
    >
      <a
        href="#hero"
        style={{
          fontFamily: "var(--font-cinzel)",
          fontSize: "1.4rem",
          fontWeight: 900,
          letterSpacing: "0.2em",
          color: "#E8E8F0",
          textDecoration: "none",
          textShadow: "0 0 20px rgba(123,47,255,0.4)",
        }}
      >
        KURAI
      </a>

      <ul className="hidden md:flex gap-10 list-none">
        {["Gallery", "About", "Commission"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              className="transition-colors duration-300"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                color: "#6B6B8A",
                textDecoration: "none",
                textTransform: "uppercase",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#E8E8F0")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#6B6B8A")}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
