import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0a0a0c", 2: "#1a1d20", 3: "#44474b", 4: "#6b6e72", 5: "#9296a0" },
        paper: { DEFAULT: "#fbfbfa", 2: "#f5f5f3", 3: "#ededea" },
        line: { DEFAULT: "#d8d8d3", 2: "#c4c4be", 3: "#a8a8a1" },
        edge: { DEFAULT: "#1d4ed8", soft: "#eef2ff" },
        pos: { DEFAULT: "#15803d", soft: "#f0fdf4" },
        neg: { DEFAULT: "#b91c1c", soft: "#fef2f2" },
        warn: { DEFAULT: "#b45309", soft: "#fefce8" },
        promo: { DEFAULT: "#be185d", soft: "#fdf2f8" },
        lot: { DEFAULT: "#c2410c", soft: "#fff7ed" },
        svc: { DEFAULT: "#0e7490", soft: "#ecfeff" },
        partner: { DEFAULT: "#0e7490", soft: "#ecfeff" },
        ai: { DEFAULT: "#7c3aed", soft: "#f5f3ff" },
        vendor: { DEFAULT: "#047857", soft: "#ecfdf5" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      borderRadius: { none: "0", DEFAULT: "0", sm: "0", md: "0", lg: "0", xl: "0", full: "0" },
      maxWidth: { shell: "1440px" },
    },
  },
  plugins: [],
};
export default config;
