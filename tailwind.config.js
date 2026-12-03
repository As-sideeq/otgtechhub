/** @type {import('tailwindcss').Config} */
export default {
  // `hover:` utilities only apply on devices that can really hover, so cards and
  // buttons no longer get stuck in their hover state after a tap on touch screens.
  future: { hoverOnlyWhenSupported: true },
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // Deep midnight navy: richer and bluer than before
        ink: {
          DEFAULT: "#0A1F3D",
          light: "#12305A",
          deep: "#06142A",
        },
        // Cool, clean paper tones (replaces the yellowish cream)
        vellum: {
          DEFAULT: "#F2F5F9",
          dim: "#E6ECF3",
          white: "#FFFFFF",
        },
        graphite: "#2A3441",
        mist: "#98A6BC",
        // Luminous amber-gold accent (replaces the muddy brown brass)
        brass: {
          DEFAULT: "#C48A1C",
          light: "#F0C25A",
          dark: "#8A5F0C",
        },
        // Vivid technical blue for kickers and highlights
        blueprint: {
          DEFAULT: "#1A6EA6",
          light: "#5FB4EA",
        },
        hairline: "#D5DEE9",
        "hairline-dark": "rgba(242,245,249,0.14)",
      },
      fontFamily: {
        serif: ["Fraunces Variable", "Georgia", "serif"],
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1240px",
      },
      borderRadius: {
        sm: "3px",
        DEFAULT: "4px",
        md: "6px",
      },
      boxShadow: {
        glow: "0 8px 30px -8px rgba(240,194,90,0.55)",
      },
      transitionTimingFunction: {
        instrument: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
