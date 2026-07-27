/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0A6E7A",
          dark: "#085A64",
          light: "#0D8A98",
        },
        secondary: {
          DEFAULT: "#E8A87C",
          dark: "#D4926A",
          light: "#F0C4A8",
        },
        accent: "#2D4059",
        highlight: "#27AE60",
        surface: "#F8F9FA",
        ink: "#2C3E50",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(10, 110, 122, 0.08)",
        lift: "0 12px 40px rgba(45, 64, 89, 0.12)",
      },
      backgroundImage: {
        "hero-overlay":
          "linear-gradient(120deg, rgba(10,110,122,0.88) 0%, rgba(45,64,89,0.55) 55%, rgba(232,168,124,0.35) 100%)",
        "section-fade":
          "linear-gradient(180deg, #F8F9FA 0%, #FFFFFF 50%, #F0F7F8 100%)",
      },
    },
  },
  plugins: [],
};
