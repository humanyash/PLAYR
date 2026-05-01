import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07060D",
          900: "#0B0817",
          800: "#0F0B1E",
          700: "#151028",
          600: "#1A1233",
          500: "#251845",
        },
        violet: {
          400: "#A78BFA",
          500: "#8B5CF6",
          600: "#7C3AED",
          700: "#6D28D9",
        },
        coral: {
          400: "#FB7185",
          500: "#F43F5E",
          600: "#E11D48",
        },
        /* Fire brand ramp — primary brand accent (crimson -> orange -> gold) */
        brand: {
          300: "#FBBF24",
          400: "#F97316",
          500: "#DC2626",
          600: "#991B1B",
        },
        gold: {
          300: "#FDE68A",
          400: "#FBBF24",
          500: "#EAB308",
          600: "#CA8A04",
        },
        orange: {
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
        },
        /* Warm cream ramp for light mode surfaces */
        snow: {
          50: "#FFFBF5",
          100: "#FEF6EB",
          200: "#FEE7D4",
          300: "#FDD5B3",
          400: "#FAB180",
        },
        text: {
          primary: "#F5F3FF",
          secondary: "#A8A1C7",
          muted: "#6B6686",
          faint: "#3F3A55",
        },
      },
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(2.5rem, 5vw, 4.5rem)", { lineHeight: "1.0", letterSpacing: "-0.035em" }],
        "display-md": ["clamp(2rem, 3.5vw, 3rem)", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "20px",
        "3xl": "28px",
      },
      backgroundImage: {
        /* Fire gradient — crimson -> red -> orange -> gold */
        "gradient-brand":
          "linear-gradient(135deg, #991B1B 0%, #DC2626 30%, #F97316 65%, #FBBF24 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, rgba(153,27,27,0.35) 0%, rgba(220,38,38,0.3) 30%, rgba(249,115,22,0.3) 65%, rgba(251,191,36,0.35) 100%)",
        "radial-glow":
          "radial-gradient(ellipse at center, rgba(249,115,22,0.3) 0%, rgba(220,38,38,0.18) 35%, transparent 70%)",
        "conic-halo":
          "conic-gradient(from 180deg at 50% 50%, #991B1B, #DC2626, #F97316, #FBBF24, #991B1B)",
        "grid-faint":
          "linear-gradient(rgba(168,161,199,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(168,161,199,0.05) 1px, transparent 1px)",
      },
      boxShadow: {
        glow: "0 0 40px -5px rgba(249,115,22,0.5), 0 0 80px -20px rgba(251,191,36,0.4)",
        "glow-sm": "0 0 20px -2px rgba(249,115,22,0.42)",
        card: "0 30px 80px -30px rgba(0,0,0,0.8), 0 0 0 1px rgba(168,161,199,0.06) inset",
        "card-hover":
          "0 40px 100px -20px rgba(220,38,38,0.45), 0 0 0 1px rgba(249,115,22,0.28) inset",
      },
      animation: {
        "gradient-shift": "gradientShift 10s ease infinite",
        "glow-pulse": "glowPulse 6s ease-in-out infinite",
        "float-slow": "floatSlow 8s ease-in-out infinite",
        "marquee": "marquee 40s linear infinite",
        "marquee-rev": "marqueeRev 45s linear infinite",
        "dash-flow": "dashFlow 3s linear infinite",
        "conic-spin": "conicSpin 12s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-14px) rotate(0.5deg)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeRev: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
        dashFlow: {
          "0%": { strokeDashoffset: "0" },
          "100%": { strokeDashoffset: "-40" },
        },
        conicSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
