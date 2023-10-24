/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors')

module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    colors: {
      transparent: 'transparent',
        black: colors.black,
        white: colors.white,
        gray: colors.gray,
      primary: {
        1: '#ececfa',
        2: '#d3d3f1',
        3: '#bbbbec',
        4: '#4f4fc8',
        5: '#3535aa',
        6: '#282880',
        7: '#1b1b55',
        8: '#161644'
      },
      'primary-light': {
        1: '#deffe7',
        2: '#beffce',
        3: '#9dffb6',
        4: '#5cff85',
        5: '#05ff44',
        6: '#00ae2c',
        7: '#005716'
      },
      secondary: {
        1: '#e8ecf0',
        2: '#d9dde1',
        3: '#a5adb6',
        4: '#818b95',
        5: '#6c7883',
        6: '#374757',
        7: '#0f2133'
      },

      neutral: {
        1: '#fafafa',
        2: '#f2f2f3',
        3: '#eaebec',
        4: '#c2c4c8',
        5: '#919498',
        6: '#6b6e73',
        7: '#484a4d'
      },

      callout: {
        1: '#fff8dd',
        2: '#ffeea9',
        3: '#ffe269',
        4: '#ffc71f',
        5: '#d6ae25',
        6:'#99882e',
        7: '#594f1b'
      }


    },
    extend: {},
  },
    plugins: [require('@tailwindcss/forms')],
}

