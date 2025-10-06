/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.{html,js}"],
  theme: {
    extend: {
      colors:{
        orange: '#F47C20',
        paleOrange: '#FCE8DB',
        blueGray: '#BFC4CC',
        lightgray: '#E2E6F2'
      },

      fontFamily: {
        Kumbh: ['kumbh+Sans', 'sans-serif'],
      },
      fontWeight:{
        regular : 400,
        bold :700
      }
    },
  },
  plugins: [],
}; 

