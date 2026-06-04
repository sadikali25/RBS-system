import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#D85A30",
          light: "#FAECE7",
          dark: "#993C1D",
        },
        success: { DEFAULT: "#3B6D11", bg: "#EAF3DE" },
        info: { DEFAULT: "#185FA5", bg: "#E6F1FB" },
        purple: { DEFAULT: "#534AB7", bg: "#EEEDFE" },
        warning: { DEFAULT: "#854F0B", bg: "#FAEEDA" },
        danger: { DEFAULT: "#A32D2D", bg: "#FCEBEB" },
        page: { DEFAULT: "#F7F6F3", dark: "#0f0f0f" },
        card: { DEFAULT: "#FFFFFF", dark: "#1a1a1a" },
        sidebar: { DEFAULT: "#FFFFFF", dark: "#141414" },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
      },
      borderRadius: {
        card: "12px",
      },
    },
  },
  plugins: [],
};

export default config;
