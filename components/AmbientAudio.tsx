"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Phrygian dominant scale — cinematic dark modal tonality ────────
const ROOT = 45; // A2 MIDI
const SCALE_SEMI = [0, 1, 4, 5, 7, 8, 10];
const CHORD_VOICINGS = [
  [0, 4, 7, 10],
  [0, 1, 7],
  [5, 8, 12, 15],
  [3, 7, 10, 14],
];

function midiToHz(m: number) { return 440 * Math.pow(2, (m - 69) / 12); }
function scaleNote(deg: number, oct = 0) {
  return midiToHz(ROOT + SCALE_SEMI[deg % SCALE_SEMI.length] + oct * 12);
}

function buildReverb(ctx: AudioContext, dur = 4.5, decay = 3) {
  const len = ctx.sampleRate * dur;
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++)
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  const conv = ctx.createConvolver();
  conv.buffer = buf;
  return conv;
}

export default function AmbientAudio() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const [showTooltip, setShowTooltip] = useState(false);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const reverbRef = useRef<ConvolverNode | null>(null);
  const nodesRef = useRef<AudioNode[]>([]);
  const schedulerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const arpRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isPlayingRef = useRef(false);

  const safeStop = (n: AudioNode) => {
    try { (n as AudioBufferSourceNode).stop?.(); } catch {}
    try { n.disconnect(); } catch {}
  };

  const createStringPad = useCallback((ctx: AudioContext, freq: number, gain = 0.052) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 4);
    [0, 7, 14, -7].forEach((dt, i) => {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.value = freq * (i === 3 ? 0.5 : 1);
      osc.detune.value = dt;
      const filt = ctx.createBiquadFilter();
      filt.type = "lowpass"; filt.frequency.value = 550 + Math.random() * 200; filt.Q.value = 1.2;
      const vib = ctx.createOscillator();
      vib.frequency.value = 4.5 + Math.random() * 0.5;
      const vibG = ctx.createGain(); vibG.gain.value = freq * 0.0035;
      vib.connect(vibG); vibG.connect(osc.frequency); vib.start();
      osc.connect(filt); filt.connect(g); osc.start();
      nodesRef.current.push(osc, vib, filt, vibG);
    });
    nodesRef.current.push(g);
    return g;
  }, []);

  const createChoirPad = useCallback((ctx: AudioContext, freq: number, gain = 0.028) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 6);
    [{ f: 680, q: 9 }, { f: 1100, q: 14 }].forEach(({ f, q }) => {
      const osc = ctx.createOscillator();
      osc.type = "sawtooth"; osc.frequency.value = freq;
      osc.detune.value = (Math.random() - 0.5) * 10;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = q;
      const eg = ctx.createGain(); eg.gain.value = 0.45;
      osc.connect(bp); bp.connect(eg); eg.connect(g); osc.start();
      nodesRef.current.push(osc, bp, eg);
    });
    nodesRef.current.push(g);
    return g;
  }, []);

  const createSubBass = useCallback((ctx: AudioContext, freq: number, gain = 0.22) => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 2);
    const osc = ctx.createOscillator();
    osc.type = "sine"; osc.frequency.value = freq * 0.5;
    const filt = ctx.createBiquadFilter();
    filt.type = "lowpass"; filt.frequency.value = 130; filt.Q.value = 2;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.15;
    const lfoG = ctx.createGain(); lfoG.gain.value = 0.055;
    lfo.connect(lfoG); lfoG.connect(g.gain); lfo.start();
    osc.connect(filt); filt.connect(g); osc.start();
    nodesRef.current.push(osc, lfo, lfoG, filt, g);
    return g;
  }, []);

  const createAmbientNoise = useCallback((ctx: AudioContext, gain = 0.022) => {
    const bufLen = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const f1 = ctx.createBiquadFilter(); f1.type = "bandpass"; f1.frequency.value = 250; f1.Q.value = 0.4;
    const f2 = ctx.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 380;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, ctx.currentTime); g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 7);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.065;
    const lfoG = ctx.createGain(); lfoG.gain.value = gain * 0.5;
    lfo.connect(lfoG); lfoG.connect(g.gain); lfo.start();
    src.connect(f1); f1.connect(f2); f2.connect(g); src.start();
    nodesRef.current.push(src, f1, f2, g, lfo, lfoG);
    return g;
  }, []);

  const scheduleArpeggio = useCallback((ctx: AudioContext, startTime: number) => {
    if (!masterRef.current || !reverbRef.current) return;
    const voicing = CHORD_VOICINGS[Math.floor(Math.random() * CHORD_VOICINGS.length)];
    const pattern = [...voicing, voicing[1], voicing[0]];
    const tempo = 0.36 + Math.random() * 0.14;
    pattern.forEach((degree, i) => {
      const t = startTime + i * tempo;
      const freq = scaleNote(degree % SCALE_SEMI.length, degree > 10 ? 1 : 0);
      const osc = ctx.createOscillator(); osc.type = "triangle"; osc.frequency.value = freq;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, t);
      env.gain.linearRampToValueAtTime(0.032, t + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, t + tempo * 0.8);
      const filt = ctx.createBiquadFilter(); filt.type = "bandpass"; filt.frequency.value = freq * 2; filt.Q.value = 3;
      osc.connect(filt); filt.connect(env);
      env.connect(reverbRef.current!); env.connect(masterRef.current!);
      osc.start(t); osc.stop(t + tempo);
      nodesRef.current.push(osc, env, filt);
    });
  }, []);

  const scheduleBell = useCallback((ctx: AudioContext) => {
    const wait = 11 + Math.random() * 9;
    const t = ctx.currentTime + wait;
    const freq = scaleNote(Math.floor(Math.random() * 4), 2);
    const osc1 = ctx.createOscillator(); osc1.type = "sine"; osc1.frequency.value = freq;
    const osc2 = ctx.createOscillator(); osc2.type = "sine"; osc2.frequency.value = freq * 2.756;
    const env1 = ctx.createGain(); env1.gain.setValueAtTime(0.045, t); env1.gain.exponentialRampToValueAtTime(0.0001, t + 5.5);
    const env2 = ctx.createGain(); env2.gain.setValueAtTime(0.018, t); env2.gain.exponentialRampToValueAtTime(0.0001, t + 3);
    osc1.connect(env1); env1.connect(reverbRef.current!); env1.connect(masterRef.current!);
    osc2.connect(env2); env2.connect(reverbRef.current!);
    osc1.start(t); osc1.stop(t + 6); osc2.start(t); osc2.stop(t + 3.5);
    nodesRef.current.push(osc1, osc2, env1, env2);
    schedulerRef.current = setTimeout(() => { if (isPlayingRef.current) scheduleBell(ctx); }, wait * 950);
  }, []);

  const loopArpeggio = useCallback((ctx: AudioContext) => {
    const interval = 2.6 + Math.random() * 1.6;
    scheduleArpeggio(ctx, ctx.currentTime + 0.05);
    arpRef.current = setTimeout(() => { if (isPlayingRef.current) loopArpeggio(ctx); }, interval * 1000);
  }, [scheduleArpeggio]);

  const start = useCallback(() => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    ctxRef.current = ctx;
    const mg = ctx.createGain(); mg.gain.value = volume / 100;
    mg.connect(ctx.destination); masterRef.current = mg;
    const rev = buildReverb(ctx, 5, 2.8); reverbRef.current = rev;
    const revG = ctx.createGain(); revG.gain.value = 0.42;
    rev.connect(revG); revG.connect(mg); nodesRef.current.push(rev, revG);
    [0, 4, 7].forEach((deg, i) => {
      const p = createStringPad(ctx, scaleNote(deg, i === 2 ? 1 : 0)); p.connect(rev); p.connect(mg);
    });
    const hiPad = createStringPad(ctx, scaleNote(7, 1), 0.025); hiPad.connect(rev); hiPad.connect(mg);
    [0, 3].forEach(deg => { const c = createChoirPad(ctx, scaleNote(deg, -1)); c.connect(rev); c.connect(mg); });
    const bass = createSubBass(ctx, scaleNote(0, 0)); bass.connect(mg);
    const noise = createAmbientNoise(ctx); noise.connect(rev);
    loopArpeggio(ctx); scheduleBell(ctx);
    isPlayingRef.current = true; setPlaying(true);
  }, [volume, createStringPad, createChoirPad, createSubBass, createAmbientNoise, loopArpeggio, scheduleBell]);

  const stop = useCallback(() => {
    if (!masterRef.current || !ctxRef.current) return;
    masterRef.current.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 1.5);
    setTimeout(() => {
      if (schedulerRef.current) clearTimeout(schedulerRef.current);
      if (arpRef.current) clearTimeout(arpRef.current);
      nodesRef.current.forEach(safeStop); nodesRef.current = [];
      ctxRef.current?.close(); ctxRef.current = null;
      isPlayingRef.current = false; setPlaying(false);
    }, 1600);
  }, []);

  const handleVolumeChange = (val: number) => {
    setVolumeState(val);
    if (masterRef.current) masterRef.current.gain.value = val / 100;
  };

  // Resume on interaction
  useEffect(() => {
    const resume = () => { if (ctxRef.current?.state === "suspended") ctxRef.current.resume(); };
    document.addEventListener("click", resume);
    return () => document.removeEventListener("click", resume);
  }, []);

  return (
    <motion.button
      onClick={() => playing ? stop() : start()}
      className="fixed bottom-8 right-8 z-50 flex items-center gap-3 overflow-hidden"
      style={{
        padding: "0.65rem 1.25rem 0.65rem 0.9rem",
        background: "rgba(14,14,20,0.88)",
        border: `1px solid ${playing ? "rgba(0,212,255,0.45)" : "rgba(123,47,255,0.4)"}`,
        backdropFilter: "blur(16px)",
        transition: "border-color .3s",
      }}
      whileHover={{
        boxShadow: playing
          ? "0 0 20px rgba(0,212,255,0.25)"
          : "0 0 20px rgba(123,47,255,0.3)",
      }}
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && !playing && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              bottom: "calc(100% + 8px)",
              right: 0,
              background: "rgba(14,14,20,0.95)",
              border: "1px solid rgba(123,47,255,0.3)",
              padding: "0.4rem 0.75rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              color: "#9D5FFF",
              whiteSpace: "nowrap",
              textTransform: "uppercase",
            }}
          >
            Activate Shadow Aria
          </motion.span>
        )}
      </AnimatePresence>

      {/* Visualizer bars */}
      <div className="flex items-center gap-0.5" style={{ height: 18 }}>
        {[6, 12, 8, 14, 5].map((h, i) => (
          <motion.div
            key={i}
            style={{
              width: 3,
              borderRadius: 2,
              background: playing ? "#00D4FF" : "#9D5FFF",
            }}
            animate={playing
              ? { height: [h, 17, h + 2, 4, h] }
              : { height: 4 }
            }
            transition={playing
              ? { duration: 0.7 + i * 0.1, repeat: Infinity, delay: i * 0.12, ease: "easeInOut" }
              : { duration: 0.3 }
            }
          />
        ))}
      </div>

      {/* Label */}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.65rem",
          letterSpacing: "0.2em",
          color: playing ? "#00D4FF" : "#6B6B8A",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
          transition: "color .3s",
          position: "relative",
          zIndex: 1,
        }}
      >
        {playing ? "Shadow Aria" : "Silence"}
      </span>

      {/* Volume slider — appears when playing */}
      <AnimatePresence>
        {playing && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 90, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <span style={{ fontSize: "0.7rem", color: "#00D4FF" }}>♪</span>
            <input
              type="range"
              min={0}
              max={100}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              style={{
                WebkitAppearance: "none",
                appearance: "none",
                width: 64,
                height: 2,
                background: `linear-gradient(to right, #00D4FF ${volume}%, rgba(107,107,138,0.4) ${volume}%)`,
                outline: "none",
                border: "none",
              }}
              className="vol-range"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .vol-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: #00D4FF;
          box-shadow: 0 0 6px #00D4FF;
        }
      `}</style>
    </motion.button>
  );
}