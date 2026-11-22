import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          main: "#F8F7F2",       // warm off-white
          secondary: "#EFEEE7",  // soft natural beige
          card: "#F4F3ED",
          elevated: "#FFFFFF",
        },
        primary: {
          DEFAULT: "#24352D",    // deep forest green
          dark: "#1A2721",
          light: "#364D41",
        },
        muted: {
          DEFAULT: "#777A70",    // muted stone grey
          light: "#9A9D93",
          dark: "#5A5D54",
        },
        accent: {
          DEFAULT: "#8C9A76",    // muted mountain sage
          light: "#A4B18F",
          dark: "#727F5D",
        },
        highlight: {
          DEFAULT: "#C8B998",    // warm alpine sand
          light: "#D8CBB0",
          dark: "#B3A27D",
        },
        border: {
          DEFAULT: "#DFDED5",    // subtle warm grey
          light: "#EAE9E2",
          dark: "#CDCCC2",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Playfair Display", "Georgia", "serif"],
        sans: ["Manrope", "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        ultra: "0.3em",
      },
    },
  },
  plugins: [],
};
export default config;
