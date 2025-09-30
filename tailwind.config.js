/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      './app/**/*.{js,ts,jsx,tsx}',
      './components/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
      extend: {
        clipPath: {
          custom: 'polygon(0 0, 100% 0, 100% 100%, 50px 100%, 0 90%)',
        },
      },
    },
    plugins: [
      require('tailwind-scrollbar-hide'),
      require('@tailwindcss/line-clamp'),
    ],
  }
  