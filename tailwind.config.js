/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#090a0d",
        bg2: "#111318",
        surface: "#151820",
        fg: "#f1f3f5",
        muted: "#9ca3af",
        line: "rgba(255,255,255,0.09)",
        accent: "#f0b429",
        "accent-soft": "#ffd166",
        "accent-dim": "rgba(240,180,41,0.14)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        pulseDot: {
          "0%": { boxShadow: "0 0 0 0 rgba(74,222,128,.45)" },
          "70%": { boxShadow: "0 0 0 8px rgba(74,222,128,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(74,222,128,0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 2s infinite",
      },
    },
  },
  plugins: [],
};
