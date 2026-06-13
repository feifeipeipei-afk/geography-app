/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4A90D9',
        secondary: '#67C23A',
        accent: '#E6A23C',
        danger: '#F56C6C'
      }
    },
  },
  plugins: [],
}
