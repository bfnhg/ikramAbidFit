/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'baby-pink': {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        'soft-pink': {
          50: '#fef7f7',
          100: '#fdeaea',
          200: '#fad5d5',
          300: '#f5b3b3',
          400: '#ed8a8a',
          500: '#e36666',
          600: '#d14a4a',
          700: '#b03a3a',
          800: '#923333',
          900: '#7a2e2e',
        }
      }
    },
  },
  plugins: [],
};
