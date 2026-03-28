/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Orbitron"', 'monospace'],
        'body': ['"Share Tech Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
