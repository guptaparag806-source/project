import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070b14",
        surface: {
          DEFAULT: "#0f172a",
          dark: "#0b1120",
          card: "rgba(15, 23, 42, 0.75)",
          border: "rgba(16, 185, 129, 0.2)",
          hover: "rgba(30, 41, 59, 0.8)",
        },
        eco: {
          primary: "#10b981",  // Vibrant Emerald
          glow: "#34d399",     // Neon Leaf Green
          cyan: "#06b6d4",     // Sci-fi Cyan
          electric: "#38bdf8", // Holographic Sky
          gold: "#fbbf24",     // Cyber Gold
          text: "#f8fafc",     // Crisp Slate White
          muted: "#94a3b8",    // Slate Muted
        },
        waste: {
          organic: "#10b981",  // Emerald
          plastic: "#0284c7",  // Cyber Blue
          paper: "#f59e0b",    // Amber
          metal: "#94a3b8",    // Chrome
          glass: "#06b6d4",    // Cyan
          ewaste: "#a855f7",   // Neon Purple
          hazardous: "#ef4444",// Warning Red
          textile: "#ec4899",  // Rose Pink
        }
      },
      animation: {
        "scan-beam": "scanBeam 2.5s cubic-bezier(0.4, 0, 0.2, 1) infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 3s ease-in-out infinite alternate",
      },
      keyframes: {
        scanBeam: {
          "0%, 100%": { transform: "translateY(0%)", opacity: "0.4" },
          "50%": { transform: "translateY(100%)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 15px rgba(16, 185, 129, 0.2)" },
          "100%": { boxShadow: "0 0 35px rgba(6, 182, 212, 0.4)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
