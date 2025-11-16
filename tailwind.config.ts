import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./pages/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#030712",
        neon: {
          cyan: "#5ef5ff",
          blue: "#4fd3ff",
          green: "#8bff9b"
        },
        slate: {
          950: "#020617"
        }
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
        mono: ["'Space Mono'", "monospace"]
      },
      boxShadow: {
        glow: "0 0 25px rgba(94, 245, 255, 0.2)"
      },
      backgroundImage: {
        "grid-slate":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "hero-gradient":
          "radial-gradient(circle at 20% 20%, rgba(79, 211, 255, 0.45), transparent 55%), radial-gradient(circle at 80% 30%, rgba(139, 255, 155, 0.4), transparent 60%), radial-gradient(circle at 50% 80%, rgba(94, 245, 255, 0.35), transparent 60%)"
      },
      backgroundSize: {
        grid: "80px 80px"
      }
    }
  },
  plugins: []
};

export default config;
