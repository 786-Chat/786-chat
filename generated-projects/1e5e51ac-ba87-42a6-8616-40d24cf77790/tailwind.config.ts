import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#05061a",
        indigoDeep: "#0b0f3a",
        cyanGlow: "#5ee7ff",
        violetGlow: "#a78bfa"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glass: "0 24px 60px -24px rgba(8, 12, 48, 0.85), inset 0 1px 0 rgba(255,255,255,0.28)"
      }
    }
  },
  plugins: []
};

export default config;
