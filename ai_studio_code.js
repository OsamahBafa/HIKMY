/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        hikmy: {
          midnight: "#0B132B",
          emerald: "#063D36",
          gold: "#D4AF37",
          ivory: "#FFF9F0",
          rose: "#B76E79",
          sage: "#A8C3A0"
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'Noto Sans Arabic', 'sans-serif']
      }
    },
  },
  plugins: [],
}