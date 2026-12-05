import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        // ClearRupee brand system — strictly no blue
        emerald: {
          DEFAULT: "#075B3B",
          50: "#EAF4EF",
          100: "#D0E6DB",
          200: "#A2CDB8",
          300: "#6FB392",
          400: "#2E8A62",
          500: "#119447",
          600: "#0B7A47",
          700: "#075B3B",
          800: "#064A30",
          900: "#043522",
          950: "#022015",
        },
        brand: {
          DEFAULT: "#119447",
          green: "#119447",
          deep: "#075B3B",
        },
        lime: {
          DEFAULT: "#8DDC28",
          50: "#F4FCE5",
          100: "#E7F9C7",
          200: "#D2F293",
          300: "#B6E95A",
          400: "#8DDC28",
          500: "#73C016",
          600: "#58990F",
          700: "#427312",
        },
        charcoal: {
          DEFAULT: "#202521",
          light: "#2C332D",
        },
        offwhite: "#F7F9F6",
        softgrey: "#E9EDE9",
        muted: "#727B74",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "7xl": ["4.5rem", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "8xl": ["6rem", { lineHeight: "1", letterSpacing: "-0.035em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(7, 91, 59, 0.08), 0 8px 24px -8px rgba(7, 91, 59, 0.10)",
        card: "0 1px 2px rgba(16, 24, 40, 0.04), 0 12px 32px -12px rgba(7, 91, 59, 0.16)",
        float: "0 24px 60px -18px rgba(7, 91, 59, 0.28)",
        glow: "0 0 0 1px rgba(141, 220, 40, 0.35), 0 12px 40px -12px rgba(141, 220, 40, 0.45)",
      },
      backgroundImage: {
        "grid-emerald":
          "linear-gradient(rgba(7,91,59,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(7,91,59,0.06) 1px, transparent 1px)",
        "hero-radial":
          "radial-gradient(60% 80% at 80% 10%, rgba(141,220,40,0.18) 0%, transparent 60%), radial-gradient(70% 90% at 10% 20%, rgba(17,148,71,0.14) 0%, transparent 55%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 2.2s cubic-bezier(0.4,0,0.2,1) infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
