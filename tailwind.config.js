/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        foundation: {
          green: '#5cb85c',
          gold: '#D4AF37',
          orange: '#ff9f00',
        }
      }
    },
  },
  plugins: [],
}
