/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');
const defaultTheme = require('tailwindcss/defaultTheme');
const plugin = require('tailwindcss/plugin');

const packages = [
  'authentication',
  'content-item',
  'model-field',
  'workspace',
  'workspace-member',
  'subscription',
  'ai-copilot'
];

module.exports = {
  darkMode: 'selector',
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './packages/ui/src/**/*.{js,ts,jsx,tsx}',
    `./packages/{${packages.join(',')}}/**/*.{js,ts,jsx,tsx}`
  ],
  theme: {
    screens: {
      xs: '390px',
      ...defaultTheme.screens
    },
    fontFamily: {
      sans: ['Inter', ...defaultTheme.fontFamily.sans],
      serif: [...defaultTheme.fontFamily.serif],
      mono: [...defaultTheme.fontFamily.mono]
    },
    extend: {
      colors: {
        transparent: 'transparent',
        loader: '#e5e5e5',
        placeholder: '#6b7280',
        gray: {
          ...colors.gray,
          50: 'rgb(252, 252, 252)',
          75: '#fafafb',
          450: '#848688',
          550: '#646464',
          750: '#333333',
          770: '#323232'
        },

        primary: {
          50: '#D9E4E1',
          100: '#BDC8C5',
          200: '#9DAEA9',
          300: '#708882',
          400: '#55716A',
          500: '#2A4E45',
          600: '#26473F',
          700: '#1E3731',
          800: '#172B26',
          900: '#12211D',
          950: '#12211D'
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
          50: '#E6F7FE',
          100: '#D5EFF8',
          200: '#ABD6E6',
          300: '#83B9CF',
          400: '#68A0B7',
          500: '#528AA2',
          600: '#336D86',
          700: '#19546D',
          800: '#144357',
          900: '#0F3241',
          950: '#081921'
        },
        neutral: {
          50: '#F7F9F2',
          100: '#E9EDE5',
          200: '#D4D9D1',
          300: '#C0C7BD',
          400: '#A4AEA4',
          500: '#929D93',
          600: '#7F8E82',
          700: '#607268',
          800: '#314641',
          900: '#0A211F',
          950: '#011219'
        },
        constructive: {
          50: '#D2FEE1',
          100: '#BFFAD4',
          200: '#AAF4C5',
          300: '#7FD9A5',
          400: '#43B885',
          500: '#0EA570',
          600: '#00875B',
          700: '#1B7350',
          800: '#185C40',
          900: '#0E3E2B',
          950: '#05271B'
        },
        destructive: {
          50: '#FEEBEB',
          100: '#FDE2E0',
          200: '#FECDC8',
          300: '#F6A2A2',
          400: '#EE8485',
          500: '#EB6669',
          600: '#CB494C',
          700: '#AE403F',
          800: '#90302C',
          900: '#671A17',
          950: '#480707'
        },
        info: {
          50: '#E7F4FF',
          100: '#D9EEFF',
          200: '#BDE0FD',
          300: '#89BEEB',
          400: '#68AAE1',
          500: '#4E96D5',
          600: '#307BB8',
          700: '#2C68A1',
          800: '#235386',
          900: '#13385F',
          950: '#0C233B'
        },
        callout: {
          50: '#FEF7C5',
          100: '#FDEEA4',
          200: '#FBE387',
          300: '#F9D86F',
          400: '#F9D05C',
          500: '#E7C245',
          600: '#D0AF3C',
          700: '#A48D26',
          800: '#86762C',
          900: '#60572A',
          950: '#342F17'
        },
        accent: {
          1: '#3DCA9B',
          2: '#207FA8',
          3: '#F8BC3C',
          4: '#E169C6',
          5: '#46B4E2',
          6: '#FF8282',
          7: '#6E55D6',
          8: '#3BA974',
          9: '#F4944E',
          10: '#B4DB61'
        }
      },
      keyframes: {
        float: {
          '0%': { transform: 'translateY(4px) rotate(1deg)' },
          '100%': { transform: 'translateY(-4px) rotate(-1deg)' }
        },
        'float-top': {
          '0%': { transform: 'translateY(-8px) rotate(1deg)' },
          '100%': { transform: 'translateY(0px) rotate(-1deg)' }
        },
        'float-bottom': {
          '0%': { transform: 'translateY(0px) rotate(0deg)' },
          '100%': { transform: 'translateY(8px) rotate(0deg)' }
        }
      },
      animation: {
        float: 'float 2s ease-in-out infinite alternate ',
        'float-top': 'float-top 2s ease-in-out infinite alternate both',
        'float-bottom': 'float-bottom 2s ease-in-out infinite alternate both'
      },
      fontSize: {
        '2.5xl': '1.75rem'
      }
    }
  },
  safelist: [
    'bg-loader',
    'fill-loader',
    'stroke-loader',
    {
      pattern:
        /(bg|border|text|stroke|fill|outline)-(accent|primary|gray|black|loader)((-(\d{1,3}))|(\/\d{1-3}))/
    }
  ],
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-react-aria-components'),
    require('tailwindcss-animate'),
    require('@thoughtbot/tailwindcss-aria-attributes'),
    plugin(({ matchUtilities, theme }) => {
      matchUtilities(
        {
          'animation-delay': (value) => ({
            'animation-delay': value
          })
        },
        {
          values: theme('transitionDelay')
        }
      );
    })
  ]
};
