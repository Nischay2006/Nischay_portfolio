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
        background: "#030406",
        surface: {
          DEFAULT: "#090C12",
          elevated: "#0E141E",
          subtle: "#151E2C",
        },
        border: {
          DEFAULT: "rgba(125, 211, 252, 0.16)",
          hover: "rgba(56, 189, 248, 0.5)",
        },
        accent: {
          blue: "#38BDF8",
          violet: "#0EA5E9",
          cyan: "#7DD3FC",
          lime: "#10B981",
        },
        foreground: {
          DEFAULT: "#F8FAFC",
          muted: "#94A3B8",
          subtle: "#64748B",
        },
      },
      fontFamily: {
        tagline: ["var(--font-tagline)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
