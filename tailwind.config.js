/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        stardroid: {
          navy: '#0a192f',
          blue: '#112240',
          violet: '#6b21a8',
          purple: '#7c3aed',
          silver: '#e2e8f0',
          gold: '#fbbf24',
        }
      },
      fontFamily: {
        sans: ['Roboto', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

