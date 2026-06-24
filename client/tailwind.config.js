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
        saffron: {
          50: '#fff1eb',
          100: '#ffdcd1',
          200: '#ffbea9',
          300: '#ff9478',
          400: '#ff5f41',
          500: '#f8341a',
          600: '#e12111',
          700: '#bc1610',
          800: '#951311',
          900: '#9F2800', // Primary Deep Saffron/Maroon
          DEFAULT: '#9F2800',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          DEFAULT: '#FFD700', // Secondary Gold
        },
        cream: {
          50: '#fffbf7',
          100: '#fff7ed',
          200: '#ffedd5',
          300: '#fed7aa',
          400: '#fdbb74',
          500: '#f97316',
          DEFAULT: '#FFF8F0', // Main Cream/White
        },
        'bg-primary': 'rgb(var(--bg-primary-rgb) / <alpha-value>)',
        'bg-secondary': 'rgb(var(--bg-secondary-rgb) / <alpha-value>)',
        'text-primary': 'rgb(var(--text-primary-rgb) / <alpha-value>)',
        'text-secondary': 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
        'border-color': 'rgb(var(--border-color-rgb) / <alpha-value>)',
        'card-bg': 'rgb(var(--card-bg-rgb) / <alpha-value>)'
      },
      fontFamily: {
        serif: ['"Noto Serif"', 'serif'],
        sans: ['"Roboto"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
