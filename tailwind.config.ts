import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F8FA",
        "canvas-inset": "#FFFFFF",
        ink: "#1F2328",
        muted: "#59636E",
        subtle: "#818A94",
        border: "#D0D7DE",
        "border-muted": "#E3E7EA",
        accent: "#0969DA",
        "accent-soft": "#DDF4FF",
        add: "#1A7F37",
        "add-bg": "#DAFBE1",
        "add-line": "#C8F5D6",
        del: "#CF222E",
        "del-bg": "#FFEBE9",
        "del-line": "#FFD8D3",
        marker: "#8250DF",
        "marker-bg": "#FBEFFF",
      },
      fontFamily: {
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(31,35,40,0.04), 0 8px 24px rgba(140,149,159,0.15)",
      },
      keyframes: {
        "diff-flash-add": {
          "0%": { backgroundColor: "#C8F5D6" },
          "100%": { backgroundColor: "transparent" },
        },
        "diff-flash-del": {
          "0%": { backgroundColor: "#FFD8D3" },
          "100%": { backgroundColor: "transparent" },
        },
      },
      animation: {
        "flash-add": "diff-flash-add 1.4s ease-out",
        "flash-del": "diff-flash-del 1.4s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
