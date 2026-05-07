/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0f',
        primary: '#0ea5e9', // cyan-500
        secondary: '#6366f1', // indigo-500
        darkcard: 'rgba(17, 24, 39, 0.7)',
      }
    },
  },
  plugins: [],
}
