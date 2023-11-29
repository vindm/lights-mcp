/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme');
const colors = require('tailwindcss/colors');

module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      sans: ['Raleway', ...defaultTheme.fontFamily.sans],
      serif: [...defaultTheme.fontFamily.serif],
      mono: [...defaultTheme.fontFamily.mono]
    },
    colors: {
      transparent: 'transparent',
      black: colors.black,
      white: colors.white,
      gray: {
        ...colors.gray,
        50: 'rgb(252, 252, 252)',
        550: '#646464',
        750: '#333333',
        770: '#323232'
      },

      primary: {
        1: '#ececfa',
        2: '#d3d3f1',
        3: '#bbbbec',
        4: '#4f4fc8',
        5: '#766AF0',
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
        1: '#FCF9EF',
        2: '#EFECE3',
        3: '#E3E0D7',
        4: '#D7D5CC',
        5: '#CCCAC2',
        6: '#D9D9D9'
      },

      callout: {
        1: '#FFFCF1',
        2: '#E9DDB2',
        3: '#CBC19B',
        4: '#ffc71f',
        5: '#d6ae25',
        6: '#99882e',
        7: '#594f1b'
      },

      accent: {
        1: '#766AF0',
        2: '#FB523D',
        3: '#FB73BB',
        4: '#78DDE4',
        5: '#89CE75',
        6: '#367323',
        7: '#FED700',
        8: '#76C5E7',
        9: '#FF9494',
        10: '#FF7900'
      },

      red: colors.red
    },
    extend: {}
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-react-aria-components'),
    require('tailwindcss-animate')
  ]
};
