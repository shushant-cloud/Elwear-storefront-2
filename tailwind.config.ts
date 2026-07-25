import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./context/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A0A0A",       // near-black, brand base
        paper: "#FAFAF8",     // warm-white background
        white: "#FFFFFF",
        grey: {
          50: "#F5F5F4",
          100: "#E9E8E5",
          200: "#D4D2CD",
          300: "#B0AEA7",
          400: "#8A8880",
          500: "#66645D",
          600: "#4A4842",
          700: "#33322D",
          800: "#1F1E1B",
          900: "#121110",
        },
        stamp: "#B8332E", // used ONLY for the 1px provenance stamp / rare focus accent
      },
      fontFamily: {
        display: ["var(--font-display)", "Helvetica Neue", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Helvetica Neue", "Arial", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      transitionTimingFunction: {
        luxe: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        stampIn: {
          "0%": { opacity: "0", transform: "scale(0.9) rotate(-2deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-2deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        stampIn: "stampIn 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
