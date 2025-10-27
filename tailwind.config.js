/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          700: '#26344B',
          600: '#2F4B68',
          500: '#4381C3',
          100: '#E6F0FA'
        }
      }
    }
  },
  plugins: []
};
