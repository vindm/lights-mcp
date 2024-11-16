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
      sans: ['Raleway', ...defaultTheme.fontFamily.sans],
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
          50: '#fbfbfe',
          1: '#f1f0fe',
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
          7: '#594f1b',
          8: '#c85f00'
        },

        accent: {
          1: '#FB523D',
          2: '#78DDE4',
          3: '#FB73BB',
          4: '#89CE75',
          5: '#FED700',
          6: '#FF9494',
          7: '#367323',
          8: '#FF7900',
          9: '#76C5E7'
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
