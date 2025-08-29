/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'din-ultrablack': ['DIN Next', 'Inter', 'sans-serif'],
        'din-normal': ['DIN Next', 'Inter', 'sans-serif'],
        'finland': ['Finland', 'Inter', 'sans-serif'],
      },
      colors: {
        'fenice-dark': '#3D3E47',
        'fenice-orange': '#D38D41',
        'fenice-blue': '#A1BACE',
        'fenice-bg': '#EFEFF0',
      }
    },
  },
  plugins: [],
}

