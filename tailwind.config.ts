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
        brand: {
          50:  "#f3f0ff",
          100: "#e9e3ff",
          200: "#d4caff",
          300: "#b4a4ff",
          400: "#9070ff",
          500: "#7c3aed", // primary purple
          600: "#6d28d9",
          700: "#5b21b6",
          800: "#4c1d95",
          900: "#3b0764",
          950: "#2e0057",
        },
        accent: {
          orange: "#ff6b35",
          "orange-light": "#fff0eb",
          yellow: "#fbbf24",
          green:  "#10b981",
          red:    "#ef4444",
        },
        surface: {
          DEFAULT: "#ffffff",
          secondary: "#f8f7ff",
          tertiary: "#f0ecff",
          dark: "#1a1033",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        card:   "0 2px 12px 0 rgba(124, 58, 237, 0.08)",
        "card-hover": "0 8px 32px 0 rgba(124, 58, 237, 0.18)",
        purple: "0 4px 24px 0 rgba(124, 58, 237, 0.3)",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      animation: {
        "shimmer": "shimmer 1.5s infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "bounce-gentle": "bounceGentle 2s infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        bounceGentle: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, #f3f0ff 0%, #e9e3ff 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #3b0764 0%, #7c3aed 50%, #9070ff 100%)",
        "shimmer-skeleton":
          "linear-gradient(90deg, #f0ecff 25%, #e9e3ff 50%, #f0ecff 75%)",
      },
    },
  },
  plugins: [],
};
export default config;
