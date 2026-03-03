import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        black: "#0B0B0F",
        deep: "#0E0E14",
        surface: "#12121A",
        blue: { DEFAULT: "#1A6EFF", glow: "#2B7FFF" },
        purple: { DEFAULT: "#7B2FFF", glow: "#9D5FFF" },
        cyan: "#00D4FF",
        muted: "#6B6B8A",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        rajdhani: ["var(--font-rajdhani)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      animation: {
        "glitch-1": "glitch1 4s infinite",
        "glitch-2": "glitch2 4s infinite",
        "scroll-pulse": "scrollPulse 2s ease-in-out infinite",
        "card-spin": "cardSpin 8s linear infinite",
        "energy-pulse": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        glitch1: {
          "0%,86%,100%": { transform: "none", opacity: "0" },
          "88%": { transform: "translate(-3px, 0)", opacity: "0.6" },
          "90%": { transform: "translate(3px, 0)", opacity: "0.4" },
          "92%": { transform: "none", opacity: "0" },
        },
        glitch2: {
          "0%,88%,100%": { transform: "none", opacity: "0" },
          "90%": { transform: "translate(4px, 0)", opacity: "0.5" },
          "92%": { transform: "translate(-2px, 0)", opacity: "0.3" },
          "94%": { transform: "none", opacity: "0" },
        },
        scrollPulse: {
          "0%,100%": { opacity: "0.3", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(0.6)" },
        },
        cardSpin: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
