/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // This adds the "coffee" color to Tailwind
        coffee: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#a77f72',
          600: '#8a5a4c', // This is what bg-coffee-600 uses
          700: '#6f453b',
          800: '#432a23', // This is what text-coffee-800 uses
          900: '#2b1b16',
        },
      },
    },
  },
  plugins: [],
}