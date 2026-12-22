/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#08090b",
        bg2: "#0e1014",
        surface: "#14171d",
        fg: "#f3f4f6",
        muted: "#9ca3af",
        subtle: "#6b7280",
        line: "rgba(255,255,255,0.08)",
        "line-strong": "rgba(255,255,255,0.16)",
        accent: "#f0b429",
        "accent-soft": "#ffd166",
        "accent-dim": "rgba(240,180,41,0.12)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-space-grotesk)", "var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        pulseDot: {
          "0%": { boxShadow: "0 0 0 0 rgba(74,222,128,.45)" },
          "70%": { boxShadow: "0 0 0 6px rgba(74,222,128,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(74,222,128,0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2.4s infinite",
      },
    },
  },
  plugins: [],
};
