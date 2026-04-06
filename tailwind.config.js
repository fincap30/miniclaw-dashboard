/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0066CC',
          50: '#E6F0FA',
          100: '#CCE0F5',
          500: '#0066CC',
          600: '#0052A3',
          700: '#003D7A',
        },
      },
    },
  },
  plugins: [],
}
