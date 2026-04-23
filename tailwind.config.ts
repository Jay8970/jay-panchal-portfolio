import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        base: "#050816",
        panel: "#0b1328",
        line: "rgba(148, 163, 184, 0.18)",
        cyan: "#7dd3fc",
        teal: "#2dd4bf",
        gold: "#f5c56b"
      },
      fontFamily: {
        sans: ["Manrope", "Avenir Next", "Segoe UI", "sans-serif"],
        display: ["Space Grotesk", "Trebuchet MS", "sans-serif"]
      },
      boxShadow: {
        glow: "0 25px 90px rgba(45, 212, 191, 0.12)",
        inset: "inset 0 1px 0 rgba(255, 255, 255, 0.06)"
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
