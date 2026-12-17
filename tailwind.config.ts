import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#fffaf3",
        ink: "#101218",
        body: "#5f6572",
        navy: "#0b3d91",
        ultramarine: "#4166f5",
        blue: "#00299d",
        line: "#dde2ea",
        mist: "#eff3ff",
        verified: "#157f5b",
        "on-dark": "#c7d3ff",
        track: "#f4eee3",
        mono: "#663600",
        well: "#f7f8fa",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-cal)", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        chip: "0 10px 28px rgba(10, 18, 41, 0.14)",
        card: "0 10px 30px rgba(10, 18, 41, 0.12)",
        seg: "0 2px 6px rgba(10, 18, 41, 0.08)",
        menu: "0 16px 40px rgba(10, 18, 41, 0.12)",
      },
      maxWidth: {
        page: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;
