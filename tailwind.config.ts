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
        rw: {
          bg:           "#0b0c10",
          surface:      "#12131a",
          elevated:     "#17182022",
          card:         "#1c1d26",
          "card-hover": "#21222d",
          border:       "#252630",
          "border-2":   "#363748",
          text:         "#e2e4f0",
          "text-2":     "#8f92a8",
          "text-3":     "#4a4d62",
          accent:       "#7c3aed",
          "accent-dim": "#2e1a5a",
          purple:       "#a78bfa",
        },
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.15s ease-out",
        "slide-in": "slideIn 0.2s ease-out",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideIn: { "0%": { opacity: "0", transform: "translateX(8px)" }, "100%": { opacity: "1", transform: "translateX(0)" } },
        pulseDot: { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0.4" } },
      },
    },
  },
  plugins: [],
};
export default config;
