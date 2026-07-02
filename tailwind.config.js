// tailwind.config.js — M2CR Studio
// Tailwind CSS v4 theme

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {

      // ----------------------------------------
      // CORES — M2CR Studio
      // ----------------------------------------
      colors: {
        brand: {
          orange:  "#F97316", // face esquerda do cubo
          blue:    "#3B82F6", // face direita do cubo
          purple:  "#8B5CF6", // face superior do cubo
          amber:   "#F59E0B", // ponto de destaque
        },

        // Escala de cinzas da identidade
        ink: {
          900: "#1A1A1A",
          800: "#2C2C2A",
          600: "#5F5E5A",
          400: "#888780",
          200: "#B4B2A9",
          100: "#E8E6E1",
          50:  "#F7F6F3",
        },

        // Superfícies
        surface: {
          DEFAULT: "#FFFFFF",
          muted:   "#F7F6F3",
          dark:    "#1A1A1A",
        },
      },

      // ----------------------------------------
      // TIPOGRAFIA
      // ----------------------------------------
      fontFamily: {
        sans:  ["Inter", "Arial", "Helvetica", "sans-serif"],
        mono:  ["JetBrains Mono", "Fira Code", "monospace"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],        // 10px
        xs:    ["0.75rem",  { lineHeight: "1.125rem" }],    // 12px
        sm:    ["0.875rem", { lineHeight: "1.375rem" }],    // 14px
        base:  ["1rem",     { lineHeight: "1.625rem" }],    // 16px
        lg:    ["1.125rem", { lineHeight: "1.75rem" }],     // 18px
        xl:    ["1.25rem",  { lineHeight: "1.875rem" }],    // 20px
        "2xl": ["1.5rem",   { lineHeight: "2rem" }],        // 24px
        "3xl": ["1.875rem", { lineHeight: "2.375rem" }],    // 30px
        "4xl": ["2.25rem",  { lineHeight: "2.75rem" }],     // 36px
        "5xl": ["3rem",     { lineHeight: "1.15" }],        // 48px
        "6xl": ["3.75rem",  { lineHeight: "1.1" }],         // 60px
      },

      letterSpacing: {
        tightest: "-0.04em",
        tighter:  "-0.02em",
        tight:    "-0.01em",
        normal:   "0em",
        wide:     "0.06em",
        wider:    "0.12em",
        widest:   "0.2em",
        brand:    "0.35em", // usado no logotipo M2CR
      },

      // ----------------------------------------
      // ESPAÇAMENTO
      // ----------------------------------------
      spacing: {
        "4.5":  "1.125rem",
        "13":   "3.25rem",
        "15":   "3.75rem",
        "18":   "4.5rem",
        "22":   "5.5rem",
        "26":   "6.5rem",
        "30":   "7.5rem",
        "34":   "8.5rem",
        "38":   "9.5rem",
        "42":   "10.5rem",
        "128":  "32rem",
        "144":  "36rem",
      },

      // ----------------------------------------
      // BORDER RADIUS
      // ----------------------------------------
      borderRadius: {
        "2xs": "2px",
        xs:    "4px",
        sm:    "6px",
        DEFAULT: "8px",
        md:    "10px",
        lg:    "12px",
        xl:    "16px",
        "2xl": "20px",
        "3xl": "24px",
      },

      // ----------------------------------------
      // SOMBRAS
      // ----------------------------------------
      boxShadow: {
        "brand-orange": "0 4px 24px 0 rgba(249, 115, 22, 0.18)",
        "brand-blue":   "0 4px 24px 0 rgba(59, 130, 246, 0.18)",
        "brand-purple": "0 4px 24px 0 rgba(139, 92, 246, 0.18)",
        "card":         "0 2px 12px 0 rgba(0,0,0,0.07)",
        "card-hover":   "0 6px 28px 0 rgba(0,0,0,0.12)",
        "inner-sm":     "inset 0 1px 3px 0 rgba(0,0,0,0.08)",
      },

      // ----------------------------------------
      // ANIMAÇÕES
      // ----------------------------------------
      transitionDuration: {
        "250": "250ms",
        "400": "400ms",
      },

      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth": "cubic-bezier(0.4, 0, 0.2, 1)",
      },

      keyframes: {
        "fade-in": {
          "0%":   { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          "0%":   { opacity: "0", transform: "translateX(-12px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "pulse-brand": {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.6" },
        },
      },

      animation: {
        "fade-in":    "fade-in 0.4s ease-out both",
        "slide-in":   "slide-in 0.35s ease-out both",
        "pulse-brand": "pulse-brand 2s ease-in-out infinite",
      },

      // ----------------------------------------
      // GRADIENTES
      // ----------------------------------------
      backgroundImage: {
        "brand-gradient":  "linear-gradient(135deg, #F97316 0%, #8B5CF6 50%, #3B82F6 100%)",
        "brand-subtle":    "linear-gradient(135deg, rgba(249,115,22,0.08) 0%, rgba(139,92,246,0.08) 100%)",
        "dark-surface":    "linear-gradient(180deg, #1A1A1A 0%, #111111 100%)",
      },

      // ----------------------------------------
      // LARGURAS MÁXIMAS
      // ----------------------------------------
      maxWidth: {
        "8xl":  "88rem",   // 1408px
        "9xl":  "96rem",   // 1536px
        "prose-lg": "72ch",
      },

      // ----------------------------------------
      // Z-INDEX
      // ----------------------------------------
      zIndex: {
        "60":  "60",
        "70":  "70",
        "80":  "80",
        "90":  "90",
        "100": "100",
      },
    },
  },

  plugins: [],
}
