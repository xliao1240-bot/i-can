/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F3F4F1",
        card: "#FBFBF9",
        ink: "#232A34",
        muted: "#8B939E",
        line: "#E4E6E1",
        sage: "#5E9B7E",
        "sage-soft": "#DCEBE2",
        amber: "#E6B566",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        sans: [
          "Manrope",
          '"PingFang SC"',
          '"Noto Sans SC"',
          '"Microsoft YaHei"',
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(35,42,52,0.04), 0 8px 24px -12px rgba(35,42,52,0.12)",
      },
      keyframes: {
        popIn: {
          "0%": { transform: "scale(0.4)", opacity: "0" },
          "60%": { transform: "scale(1.15)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        rise: {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        floatUp: {
          "0%": { transform: "translateY(0) scale(1)", opacity: "1" },
          "100%": { transform: "translateY(-120px) scale(0.6)", opacity: "0" },
        },
      },
      animation: {
        popIn: "popIn 0.45s cubic-bezier(0.34,1.56,0.64,1) both",
        rise: "rise 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
