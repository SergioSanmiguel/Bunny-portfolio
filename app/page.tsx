"use client";

import dynamic from "next/dynamic";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Commission from "@/components/Commission";
import AmbientAudio from "@/components/AmbientAudio";
import FinalSection from "@/components/FinalSection";

// AnimatedBackground uses Three.js — load client-side only
const AnimatedBackground = dynamic(
  () => import("@/components/AnimatedBackground"),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <Cursor />
      <AnimatedBackground />
      <Nav />
      <AmbientAudio />
      <main className="relative z-10">
        <Hero />
        <div className="section-divider" />
        <Gallery />
        <div className="section-divider" />
        <About />
        <div className="section-divider" />
        <Commission />
        <FinalSection />
      </main>

      <style jsx global>{`
        .section-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(
            to right,
            transparent,
            #7b2fff,
            #1a6eff,
            transparent
          );
          opacity: 0.3;
        }
      `}</style>
    </>
  );
}
