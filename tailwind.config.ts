import type { Config } from "tailwindcss";

// Paleta "cancha nocturna": negro-verde de noche de estadio, pasto real (no neón),
// blanco tiza de las líneas y dorado de trofeo para los momentos que importan.
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pitch: {
          950: "#070F0B", // fondo, negro con fondo de pasto de noche
          900: "#0B1911",
          800: "#122417",
          700: "#1A331F",
          600: "#234527",
        },
        grass: {
          400: "#7ED993",
          500: "#4FBE71", // primario, verde de cancha real
          600: "#379956",
          700: "#297943",
        },
        chalk: {
          100: "#F6F8F4", // blanco tiza
          300: "#D9E2DA",
          500: "#8FA396", // texto secundario
        },
        gold: {
          400: "#F2CD7C",
          500: "#E8B75E", // trofeos, valor de mercado
          600: "#C99435",
        },
        redcard: {
          500: "#D64545",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "pitch-lines":
          "repeating-linear-gradient(90deg, rgba(246,248,244,0.035) 0px, rgba(246,248,244,0.035) 1px, transparent 1px, transparent 64px)",
        "stadium-glow":
          "radial-gradient(120% 90% at 50% -10%, rgba(79,190,113,0.18) 0%, rgba(7,15,11,0) 60%)",
      },
      borderRadius: {
        card: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop": {
          "0%": { transform: "scale(0.92)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "pop": "pop 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
