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
        ink: { DEFAULT: "#0f172a", muted: "#475569" },
        surface: { DEFAULT: "#f8fafc", card: "#ffffff", border: "#e2e8f0" },
        accent: { DEFAULT: "#0369a1", soft: "#e0f2fe" },
        warn: { DEFAULT: "#b45309", soft: "#ffedd5" },
        ok: { DEFAULT: "#15803d", soft: "#dcfce7" },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
