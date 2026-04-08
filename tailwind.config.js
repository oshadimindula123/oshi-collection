/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F4',
        noir: '#0D0D0D',
        gold: '#B8995A',
        'gold-light': '#D4B87A',
        'warm-grey': '#8A8580',
        stone: '#E8E4DE',
        blush: '#E8D5C9',
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.3em',
      },
    },
  },
  plugins: [],
}
