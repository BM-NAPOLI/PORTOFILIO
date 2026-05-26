module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          primary: "#0a0a0a",
          secondary: "#1a1a2e",
          tertiary: "#16213e",
        },
        neon: {
          cyan: "#00d9ff",
          pink: "#ff006e",
          purple: "#8338ec",
          blue: "#0066ff",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        mono: ["Fira Code", "monospace"],
      },
      animation: {
        glow: "glow 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      backdropBlur: {
        xl: "20px",
      },
      boxShadow: {
        neon: "0 0 20px rgba(0, 217, 255, 0.5)",
        "neon-lg": "0 0 40px rgba(0, 217, 255, 0.8)",
      },
    },
  },
  plugins: [],
};
