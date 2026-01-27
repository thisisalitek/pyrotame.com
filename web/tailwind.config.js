/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pyrotame-blue': '#0066CC',
        'pyrotame-orange': '#FF6B35',
        'pyrotame-gray': '#2C3E50',
      },
    },
  },
  plugins: [],
}
