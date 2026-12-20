/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        zepto: {
          50: '#f5f0ff',
          100: '#ebe0ff',
          200: '#d7c2ff',
          500: '#6b21a8',
          600: '#581c87',
          700: '#4a0094',
          800: '#3b007a',
          900: '#270052',
        },
        navy: {
          900: '#12172d',
          800: '#1b2240',
          700: '#252e54',
        },
        crimson: {
          50: '#fff1f4',
          100: '#ffe4ea',
          200: '#fecdd8',
          300: '#fda4b8',
          400: '#fb7192',
          500: '#f43f6e',
          600: '#e11d53',
          700: '#be1242',
          800: '#9f1239',
          900: '#881337',
        },
        brand: {
          50: '#fff0f5',
          100: '#ffe0eb',
          200: '#ffc2d6',
          300: '#ff94b8',
          400: '#e11d53',
          500: '#c81648',
          600: '#a8103b',
          700: '#8c0d31',
          800: '#730b28',
          900: '#3b007a',
        },
        forest: {
          50: '#f0fdf4',
          100: '#dcfce7',
          600: '#16a34a',
          700: '#0c831f',
          800: '#0f4c25',
          900: '#0b381b',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
