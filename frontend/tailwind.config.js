/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'base': '#0F0F0F',
        'card': '#1A1A1A',
        'subtle': '#2A2A2A',
        'accent': '#FF6B00',
        'white': '#FFFFFF',
        'muted': '#888888',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
