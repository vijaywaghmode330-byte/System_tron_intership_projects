/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'heading': ['"Clash Display"', '"Syne"', 'sans-serif'],
        'body': ['"Nunito"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
