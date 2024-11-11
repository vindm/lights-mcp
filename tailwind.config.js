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
          10: '#F9FBF7',
          50: '#F7F9F2',
          100: '#F3F5EF',
          200: '#E9EDE5',
          300: '#D8DCD5',
          400: '#B3BCB3',
          500: '#939F98',
          600: '#7A8984',
          700: '#627370',
          800: '#3F4E4C',
          900: '#223330',
          950: '#142422'
        },
        darkAlpha: {},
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
          50: '#FFEEEC',
          100: '#FDE2DF',
          200: '#FEC3BB',
          300: '#FDA99E',
          400: '#FC7D6E',
          500: '#FB523D',
          600: '#C94231',
          700: '#A13527',
          800: '#812A1F',
          900: '#672219',
          950: '#44150E'
        },
        info: {
          50: '#E6F1FF',
          100: '#D6E8FE',
          200: '#BCDBFF',
          300: '#96C3F9',
          400: '#71ADF3',
          500: '#4493F4',
          600: '#1E77D5',
          700: '#1C67B3',
          800: '#155392',
          900: '#103F6E',
          950: '#022340'
        },
        callout: {
          50: '#FFF8DD',
          100: '#FFEEA9',
          200: '#FDE272',
          300: '#FAD83E',
          400: '#F9CF11',
          500: '#E6C101',
          600: '#CFAF00',
          700: '#A89000',
          800: '#83780D',
          900: '#5C531C',
          950: '#362F09'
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
