import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A4D9B",
        accent: "#2EA8FF",
        dark: "#0E1726",
        steel: "#CBD5E1"
      },
      backgroundImage: {
        "tech-grid":
          "linear-gradient(rgba(46,168,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(46,168,255,0.08) 1px, transparent 1px)"
      },
      boxShadow: {
        glow: "0 0 40px rgba(46, 168, 255, 0.25)"
      }
    }
  },
  plugins: []
} satisfies Config;
