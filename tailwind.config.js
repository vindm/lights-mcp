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

        leaf: {
          100: '#BDC8C5',
          400: '#55716A'
        },

        primary: {
          10: '#F3F9F1',
          50: '#E9F4E6',
          100: '#D8EAD9',
          200: '#C2E0CC',
          300: '#9EC7B3',
          400: '#75AE99',
          500: '#589582',
          600: '#3B7567',
          700: '#315F53',
          800: '#2A4E45',
          900: '#1F3A34',
          950: '#172B26'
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
          50: '#F9FBF7',
          100: '#F7F9F2',
          200: '#F3F5EF',
          300: '#E9EDE5',
          400: '#D8DCD5',
          500: '#B3BCB3',
          600: '#939F98',
          700: '#7A8984',
          800: '#627370',
          900: '#3F4E4C',
          950: '#223330'
        },
        neutral: {
          10: '#FAFBFB',
          50: '#F5F6F6',
          100: '#ECEEED',
          200: '#E1E4E3',
          300: '#D8DBDB',
          400: '#C5CAC9',
          500: '#B1B8B6',
          600: '#8A9593',
          700: '#63726F',
          800: '#3C4E4A',
          900: '#293D39',
          950: '#102621'
        },
        dark: {
          0: '#fff',
          10: '#fafcfc',
          50: '#f4f6f5',
          100: '#efefef',
          200: '#e5e8e7',
          300: '#dde0df',
          400: '#cdd0cf',
          500: '#babfbe',
          600: '#989f9d',
          700: '#727b78',
          800: '#495653',
          900: '#31433f',
          // 950: '#132823',
          950: 'rgb(11, 34, 29)'
        },
        // dark: {
        //   0: 'rgba(11, 34, 29, 0)',
        //   10: 'rgba(11, 34, 29, 0.02)',
        //   50: 'rgba(11, 34, 29, 0.05)',
        //   100: 'rgba(11, 34, 29, 0.08)',
        //   200: 'rgba(11, 34, 29, 0.12)',
        //   300: 'rgba(11, 34, 29, 0.16)',
        //   400: 'rgba(11, 34, 29, 0.24)',
        //   500: 'rgba(11, 34, 29, 0.32)',
        //   600: 'rgba(11, 34, 29, 0.48)',
        //   700: 'rgba(11, 34, 29, 0.64)',
        //   800: 'rgba(11, 34, 29, 0.80)',
        //   900: 'rgba(11, 34, 29, 0.88)',
        //   950: 'rgba(11, 34, 29, 0.98)',
        //   960: 'rgba(11, 34, 29, 1)'
        // },
        light: {
          0: 'rgba(248, 251, 250, 0)',
          10: 'rgba(248, 251, 250, 0.02)',
          50: 'rgba(248, 251, 250, 0.04)',
          100: 'rgba(248, 251, 250, 0.06)',
          200: 'rgba(248, 251, 250, 0.1)',
          300: 'rgba(248, 251, 250, 0.15)',
          400: 'rgba(248, 251, 250, 0.2)',
          500: 'rgba(248, 251, 250, 0.30)',
          600: 'rgba(248, 251, 250, 0.4)',
          700: 'rgba(248, 251, 250, 0.55)',
          800: 'rgba(248, 251, 250, 0.70)',
          900: 'rgba(248, 251, 250, 0.80)',
          950: 'rgba(248, 251, 250, 0.90)'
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
          1: '#589582',
          2: '#2A7393',
          3: '#F8BC3C',
          4: '#E169C6',
          5: '#46B4E2',
          6: '#FF8282',
          7: '#6E55D6',
          8: '#199C7A',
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
      },
      maxWidth: {
        '10/12': '83.333333%'
      }
    }
  },
  safelist: [
    'bg-loader',
    'fill-loader',
    'stroke-loader',
    {
      pattern:
        /(bg|border|text|stroke|fill|outline)-(accent|primary|neutral|secondary|gray|black|loader|dark-solid)((-(\d{1,3}))|(\/\d{1-3}))/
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
