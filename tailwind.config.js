/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fdf8f0',
          100: '#f9edd9',
          200: '#f2d9ad',
          300: '#e8be7a',
          400: '#dc9f45',
          500: '#c8852a',
          600: '#a86920',
          700: '#87511d',
          800: '#6e411e',
          900: '#5b361c',
        },
        espresso: '#1a0f08',
        cream: '#fef9f0',
        mocha: '#3d1f0d',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}