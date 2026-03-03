"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";

const works = [
  {
    id: 0,
    title: "The Shadow Sovereign",
    tag: "Supernatural · Character",
    year: "2024",
    gridClass: "col-span-7 row-span-2",
    aspect: "aspect-[4/3]",
    placeholder: "shadow-sovereign",
    colors: ["#3D1870", "#1A1040"],
  },
  {
    id: 1,
    title: "Rooftop Vigil",
    tag: "Urban Fantasy · Scene",
    year: "2024",
    gridClass: "col-span-5",
    aspect: "aspect-video",
    placeholder: "rooftop-vigil",
    colors: ["#0A2A6E", "#0B0B25"],
  },
  {
    id: 2,
    title: "Crimson Convergence",
    tag: "Action · Combat",
    year: "2023",
    gridClass: "col-span-5",
    aspect: "aspect-video",
    placeholder: "crimson-convergence",
    colors: ["#350A0A", "#1A0520"],
  },
  {
    id: 3,
    title: "Soul Current",
    tag: "Spirit · Atmospheric",
    year: "2023",
    gridClass: "col-span-4",
    aspect: "aspect-square",
    placeholder: "soul-current",
    colors: ["#0A3040", "#060810"],
  },
  {
    id: 4,
    title: "Arcane Observation",
    tag: "Occult · Symbol",
    year: "2024",
    gridClass: "col-span-4",
    aspect: "aspect-square",
    placeholder: "arcane-eye",
    colors: ["#1A0A40", "#0E0818"],
  },
  {
    id: 5,
    title: "Crimson Petals",
    tag: "Dark Fantasy · Mood",
    year: "2024",
    gridClass: "col-span-4",
    aspect: "aspect-square",
    placeholder: "crimson-petals",
    colors: ["#2A0A20", "#120510"],
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<(typeof works)[0] | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-32 px-6 max-w-[1400px] mx-auto" style={{ zIndex: 2, position: "relative" }}>
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <span
          className="block mb-4 text-[0.7rem] tracking-[0.4em] uppercase"
          style={{ fontFamily: "var(--font-mono)", color: "#9D5FFF" }}
        >
          Works
        </span>
        <h2
          style={{
            fontFamily: "var(--font-cinzel)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "#E8E8F0",
            textShadow: "0 0 30px rgba(123,47,255,0.3)",
          }}
        >
          Shadows Made Visible
        </h2>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {works.map((work, i) => (
          <GalleryItem
            key={work.id}
            work={work}
            index={i}
            onClick={() => setSelected(work)}
          />
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <GalleryModal work={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryItem({
  work,
  index,
  onClick,
}: {
  work: (typeof works)[0];
  index: number;
  onClick: () => void;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const colSpan =
    index === 0
      ? "md:col-span-7 md:row-span-2 col-span-12"
      : index === 1 || index === 2
      ? "md:col-span-5 col-span-12 sm:col-span-6"
      : "md:col-span-4 col-span-12 sm:col-span-6";

  return (
    <motion.div
      ref={ref}
      className={`${colSpan} relative overflow-hidden group cursor-pointer`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onClick={onClick}
    >
      {/* Placeholder artwork */}
      <div
        className={`w-full ${index === 0 ? "min-h-[400px] md:min-h-[560px]" : "min-h-[260px]"}`}
        style={{
          background: `radial-gradient(ellipse at 40% 60%, ${work.colors[0]}, ${work.colors[1]}, #0B0B0F)`,
          position: "relative",
        }}
      >
        <ArtworkSVG id={work.id} />
      </div>

      {/* Hover glow border */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        initial={{ boxShadow: "inset 0 0 0px transparent, 0 0 0px transparent" }}
        whileHover={{
          boxShadow:
            "inset 0 0 30px rgba(123,47,255,0.12), 0 0 30px rgba(123,47,255,0.25)",
        }}
        style={{ border: "1px solid rgba(123,47,255,0)" }}
        animate={{ borderColor: "rgba(123,47,255,0)" }}
        whileHover_border={{ borderColor: "rgba(123,47,255,0.4)" }}
      />

      {/* Image zoom on hover */}
      <motion.div
        className="absolute inset-0"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.6 }}
        style={{ pointerEvents: "none" }}
      />

      {/* Overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col justify-end p-5 z-20"
        style={{
          background:
            "linear-gradient(to top, rgba(11,11,15,0.95) 0%, rgba(11,11,15,0.3) 50%, transparent 100%)",
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        <p
          className="text-[0.65rem] tracking-[0.25em] uppercase mb-1.5"
          style={{ fontFamily: "var(--font-mono)", color: "#9D5FFF" }}
        >
          {work.tag}
        </p>
        <p
          className="text-base font-semibold"
          style={{ fontFamily: "var(--font-cinzel)", color: "#E8E8F0" }}
        >
          {work.title}
        </p>
      </motion.div>
    </motion.div>
  );
}

function GalleryModal({
  work,
  onClose,
}: {
  work: (typeof works)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(11,11,15,0.96)", backdropFilter: "blur(12px)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-4xl w-full"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-[#6B6B8A] hover:text-white transition-colors"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", letterSpacing: "0.2em" }}
        >
          [ Close · ESC ]
        </button>

        <div
          className="relative border overflow-hidden"
          style={{
            borderColor: "rgba(123,47,255,0.35)",
            boxShadow: "inset 0 0 60px rgba(123,47,255,0.1)",
          }}
        >
          <div
            className="w-full"
            style={{
              background: `radial-gradient(ellipse at 40% 60%, ${work.colors[0]}, ${work.colors[1]}, #0B0B0F)`,
              minHeight: "400px",
            }}
          >
            <ArtworkSVG id={work.id} large />
          </div>
        </div>

        <div className="pt-4 flex justify-between items-start">
          <div>
            <p
              style={{ fontFamily: "var(--font-cinzel)", fontSize: "1.5rem", fontWeight: 700, color: "#E8E8F0" }}
            >
              {work.title}
            </p>
            <p
              className="mt-1 text-[0.7rem] tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-mono)", color: "#9D5FFF" }}
            >
              {work.tag} · {work.year}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// Inline SVG placeholder artworks
function ArtworkSVG({ id, large }: { id: number; large?: boolean }) {
  const h = large ? "500" : "100%";
  const svgs: Record<number, JSX.Element> = {
    0: (
      <svg width="100%" height={h} viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <ellipse cx="340" cy="300" rx="120" ry="200" fill="none" stroke="rgba(123,47,255,0.4)" strokeWidth="2"/>
        <ellipse cx="340" cy="300" rx="80" ry="150" fill="none" stroke="rgba(26,110,255,0.3)" strokeWidth="1.5"/>
        <rect x="310" y="250" width="60" height="220" rx="8" fill="#1A0A35"/>
        <ellipse cx="340" cy="235" rx="45" ry="55" fill="#220E40"/>
        <circle cx="200" cy="150" r="3" fill="rgba(123,47,255,0.8)"/>
        <circle cx="480" cy="120" r="2" fill="rgba(0,212,255,0.6)"/>
        <circle cx="520" cy="300" r="4" fill="rgba(123,47,255,0.5)"/>
        <circle cx="580" cy="100" r="50" fill="rgba(123,47,255,0.12)" stroke="rgba(123,47,255,0.4)" strokeWidth="1"/>
        <text x="200" y="50" fontFamily="serif" fontSize="14" fill="rgba(232,232,240,0.15)" letterSpacing="4">SHADOW REALM</text>
      </svg>
    ),
    1: (
      <svg width="100%" height={h} viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <rect x="0" y="250" width="600" height="150" fill="#070710"/>
        {[20,80,150,200,280,370,430,530].map((x, i) => (
          <rect key={i} x={x} y={180 + i * 8} width={40 + i * 5} height={220 - i * 5} fill="#0A0A18"/>
        ))}
        <rect x="375" y="175" width="8" height="18" rx="2" fill="#1A0A35"/>
        <ellipse cx="379" cy="170" rx="6" ry="7" fill="#220E40"/>
        <ellipse cx="379" cy="185" rx="30" ry="20" fill="rgba(123,47,255,0.12)"/>
        <text x="30" y="40" fontFamily="monospace" fontSize="12" fill="rgba(0,212,255,0.2)" letterSpacing="3">URBAN PHANTOM</text>
      </svg>
    ),
    2: (
      <svg width="100%" height={h} viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <circle cx="300" cy="200" r="80" fill="rgba(255,100,50,0.1)"/>
        <circle cx="300" cy="200" r="50" fill="rgba(255,80,20,0.15)"/>
        <polygon points="280,150 300,130 310,160" fill="rgba(255,100,50,0.4)"/>
        <polygon points="350,180 380,170 360,200" fill="rgba(255,80,20,0.3)"/>
        <line x1="0" y1="160" x2="220" y2="190" stroke="rgba(255,80,20,0.2)" strokeWidth="2"/>
        <line x1="600" y1="180" x2="380" y2="200" stroke="rgba(255,80,20,0.2)" strokeWidth="2"/>
        <text x="30" y="380" fontFamily="monospace" fontSize="11" fill="rgba(255,80,50,0.2)" letterSpacing="3">CLASH — 閃光</text>
      </svg>
    ),
    3: (
      <svg width="100%" height={h} viewBox="0 0 500 380" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <ellipse cx="250" cy="280" rx="180" ry="40" fill="rgba(0,212,255,0.08)"/>
        <path d="M70,280 Q160,240 250,260 Q340,280 430,250" stroke="rgba(0,212,255,0.3)" strokeWidth="1.5" fill="none"/>
        <rect x="225" y="160" width="50" height="120" rx="6" fill="#0D1520"/>
        <ellipse cx="250" cy="148" rx="30" ry="36" fill="#111A28"/>
        <circle cx="150" cy="150" r="20" fill="rgba(0,212,255,0.1)"/>
        <circle cx="350" cy="130" r="15" fill="rgba(0,212,255,0.08)"/>
        <text x="30" y="360" fontFamily="monospace" fontSize="10" fill="rgba(0,212,255,0.2)" letterSpacing="3">SPIRIT BINDING</text>
      </svg>
    ),
    4: (
      <svg width="100%" height={h} viewBox="0 0 500 380" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <ellipse cx="250" cy="190" rx="100" ry="50" fill="none" stroke="rgba(123,47,255,0.4)" strokeWidth="2"/>
        <circle cx="250" cy="190" r="30" fill="rgba(123,47,255,0.2)"/>
        <circle cx="250" cy="190" r="18" fill="rgba(26,110,255,0.3)"/>
        <circle cx="250" cy="190" r="8" fill="rgba(123,47,255,0.6)"/>
        <circle cx="250" cy="190" r="70" fill="none" stroke="rgba(0,212,255,0.15)" strokeWidth="1" strokeDasharray="4,6"/>
        <line x1="250" y1="80" x2="250" y2="140" stroke="rgba(123,47,255,0.3)" strokeWidth="1"/>
        <line x1="250" y1="240" x2="250" y2="300" stroke="rgba(123,47,255,0.3)" strokeWidth="1"/>
        <text x="160" y="360" fontFamily="monospace" fontSize="10" fill="rgba(123,47,255,0.25)" letterSpacing="4">ARCANE EYE</text>
      </svg>
    ),
    5: (
      <svg width="100%" height={h} viewBox="0 0 500 380" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
        <circle cx="100" cy="60" r="40" fill="rgba(180,30,80,0.15)"/>
        <circle cx="400" cy="80" r="30" fill="rgba(180,30,80,0.1)"/>
        <circle cx="420" cy="50" r="35" fill="rgba(220,60,120,0.1)" stroke="rgba(220,60,120,0.3)" strokeWidth="1"/>
        <rect x="215" y="200" width="70" height="130" rx="6" fill="#1A0518"/>
        <ellipse cx="250" cy="192" rx="35" ry="40" fill="#200A20"/>
        {[[140,150,-30],[310,120,20],[180,260,-50],[370,220,40],[80,300,-20]].map(([cx,cy,r],i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="6" ry="3" fill="rgba(220,60,120,0.25)" transform={`rotate(${r} ${cx} ${cy})`}/>
        ))}
        <text x="30" y="370" fontFamily="monospace" fontSize="10" fill="rgba(220,60,120,0.2)" letterSpacing="3">BLOOD BLOSSOM</text>
      </svg>
    ),
  };
  return svgs[id] ?? null;
}
