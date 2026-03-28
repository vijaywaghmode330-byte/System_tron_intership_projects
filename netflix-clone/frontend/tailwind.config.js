/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'netflix': ['"Netflix Sans"', '"Bebas Neue"', 'sans-serif'],
        'body': ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        'netflix-red': '#E50914',
        'netflix-dark': '#141414',
      }
    },
  },
  plugins: [],
}
