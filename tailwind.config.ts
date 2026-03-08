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
        rose: {
          50: "#FFF5F6",
          100: "#FFE4E8",
          200: "#FFCCD5",
          300: "#FFB3C1",
          400: "#FF8FA3",
          500: "#FF6B81",
          600: "#E8506A",
          700: "#CC3A55",
          800: "#A62845",
          900: "#7A1B33",
        },
        blush: {
          50: "#FDF8F9",
          100: "#FAF0F2",
          200: "#F5E1E6",
          300: "#EDCDD5",
          400: "#E4B5C1",
          500: "#D9A0AF",
        },
        cream: "#FFFAF8",
        petal: "#FFF0F3",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-nunito)", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulse_glow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255, 107, 129, 0.3)" },
          "50%": { boxShadow: "0 0 24px 8px rgba(255, 107, 129, 0.15)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "fade-in": "fade-in 0.5s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        pulse_glow: "pulse_glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
