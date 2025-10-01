/** @type {import('tailwindcss').Config} */
const colors = require('tailwindcss/colors');
const defaultTheme = require('tailwindcss/defaultTheme');
const plugin = require('tailwindcss/plugin');

const packages = [
  'ad-creative',
  'ads-account',
  'ai-copilot',
  'analytics',
  'answer',
  'authentication',
  'content-item',
  'custom-dimension',
  'model',
  'model-field',
  'subscription',
  'user',
  'workspace',
  'workspace-member',
  'homepage-insights',
  'metrics-presets',
  'report'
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
        white: 'rgb(var(--sa-background) / <alpha-value>)',
        black: 'rgb(var(--sa-foreground) / <alpha-value>)',
        gray: {
          50: 'rgb(var(--sa-gray-50) / <alpha-value>)',
          75: 'rgb(var(--sa-gray-75) / <alpha-value>)',
          100: 'rgb(var(--sa-gray-100) / <alpha-value>)',
          200: 'rgb(var(--sa-gray-200) / <alpha-value>)',
          300: 'rgb(var(--sa-gray-300) / <alpha-value>)',
          400: 'rgb(var(--sa-gray-400) / <alpha-value>)',
          450: 'rgb(var(--sa-gray-450) / <alpha-value>)',
          500: 'rgb(var(--sa-gray-500) / <alpha-value>)',
          550: 'rgb(var(--sa-gray-550) / <alpha-value>)',
          600: 'rgb(var(--sa-gray-600) / <alpha-value>)',
          700: 'rgb(var(--sa-gray-700) / <alpha-value>)',
          750: 'rgb(var(--sa-gray-750) / <alpha-value>)',
          770: 'rgb(var(--sa-gray-770) / <alpha-value>)',
          800: 'rgb(var(--sa-gray-800) / <alpha-value>)',
          900: 'rgb(var(--sa-gray-900) / <alpha-value>)',
          950: 'rgb(var(--sa-gray-950) / <alpha-value>)'
        },
        primary: {
          10: 'rgb(var(--sa-primary-10) / <alpha-value>)',
          50: 'rgb(var(--sa-primary-50) / <alpha-value>)',
          100: 'rgb(var(--sa-primary-100) / <alpha-value>)',
          200: 'rgb(var(--sa-primary-200) / <alpha-value>)',
          300: 'rgb(var(--sa-primary-300) / <alpha-value>)',
          400: 'rgb(var(--sa-primary-400) / <alpha-value>)',
          500: 'rgb(var(--sa-primary-500) / <alpha-value>)',
          600: 'rgb(var(--sa-primary-600) / <alpha-value>)',
          700: 'rgb(var(--sa-primary-700) / <alpha-value>)',
          800: 'rgb(var(--sa-primary-800) / <alpha-value>)',
          900: 'rgb(var(--sa-primary-900) / <alpha-value>)',
          950: 'rgb(var(--sa-primary-950) / <alpha-value>)'
        },
        'primary-light': {
          1: 'rgb(var(--sa-primary-light-1) / <alpha-value>)',
          2: 'rgb(var(--sa-primary-light-2) / <alpha-value>)',
          3: 'rgb(var(--sa-primary-light-3) / <alpha-value>)',
          4: 'rgb(var(--sa-primary-light-4) / <alpha-value>)',
          5: 'rgb(var(--sa-primary-light-5) / <alpha-value>)',
          6: 'rgb(var(--sa-primary-light-6) / <alpha-value>)',
          7: 'rgb(var(--sa-primary-light-7) / <alpha-value>)'
        },
        secondary: {
          50: 'rgb(var(--sa-secondary-50) / <alpha-value>)',
          100: 'rgb(var(--sa-secondary-100) / <alpha-value>)',
          200: 'rgb(var(--sa-secondary-200) / <alpha-value>)',
          300: 'rgb(var(--sa-secondary-300) / <alpha-value>)',
          400: 'rgb(var(--sa-secondary-400) / <alpha-value>)',
          500: 'rgb(var(--sa-secondary-500) / <alpha-value>)',
          600: 'rgb(var(--sa-secondary-600) / <alpha-value>)',
          700: 'rgb(var(--sa-secondary-700) / <alpha-value>)',
          800: 'rgb(var(--sa-secondary-800) / <alpha-value>)',
          900: 'rgb(var(--sa-secondary-900) / <alpha-value>)',
          950: 'rgb(var(--sa-secondary-950) / <alpha-value>)'
        },
        neutral: {
          10: 'rgb(var(--sa-neutral-10) / <alpha-value>)',
          50: 'rgb(var(--sa-neutral-50) / <alpha-value>)',
          100: 'rgb(var(--sa-neutral-100) / <alpha-value>)',
          200: 'rgb(var(--sa-neutral-200) / <alpha-value>)',
          300: 'rgb(var(--sa-neutral-300) / <alpha-value>)',
          400: 'rgb(var(--sa-neutral-400) / <alpha-value>)',
          500: 'rgb(var(--sa-neutral-500) / <alpha-value>)',
          600: 'rgb(var(--sa-neutral-600) / <alpha-value>)',
          700: 'rgb(var(--sa-neutral-700) / <alpha-value>)',
          800: 'rgb(var(--sa-neutral-800) / <alpha-value>)',
          900: 'rgb(var(--sa-neutral-900) / <alpha-value>)',
          950: 'rgb(var(--sa-neutral-950) / <alpha-value>)'
        },
        dark: {
          0: 'rgb(var(--sa-dark-0) / <alpha-value>)',
          10: 'rgb(var(--sa-dark-10) / <alpha-value>)',
          50: 'rgb(var(--sa-dark-50) / <alpha-value>)',
          100: 'rgb(var(--sa-dark-100) / <alpha-value>)',
          200: 'rgb(var(--sa-dark-200) / <alpha-value>)',
          300: 'rgb(var(--sa-dark-300) / <alpha-value>)',
          400: 'rgb(var(--sa-dark-400) / <alpha-value>)',
          500: 'rgb(var(--sa-dark-500) / <alpha-value>)',
          600: 'rgb(var(--sa-dark-600) / <alpha-value>)',
          700: 'rgb(var(--sa-dark-700) / <alpha-value>)',
          800: 'rgb(var(--sa-dark-800) / <alpha-value>)',
          900: 'rgb(var(--sa-dark-900) / <alpha-value>)',
          950: 'rgb(var(--sa-dark-950) / <alpha-value>)'
        },
        light: {
          0: 'rgb(var(--sa-light-0) / <alpha-value>)',
          10: 'rgb(var(--sa-light-10) / <alpha-value>)',
          50: 'rgb(var(--sa-light-50) / <alpha-value>)',
          100: 'rgb(var(--sa-light-100) / <alpha-value>)',
          200: 'rgb(var(--sa-light-200) / <alpha-value>)',
          300: 'rgb(var(--sa-light-300) / <alpha-value>)',
          400: 'rgb(var(--sa-light-400) / <alpha-value>)',
          500: 'rgb(var(--sa-light-500) / <alpha-value>)',
          600: 'rgb(var(--sa-light-600) / <alpha-value>)',
          700: 'rgb(var(--sa-light-700) / <alpha-value>)',
          800: 'rgb(var(--sa-light-800) / <alpha-value>)',
          900: 'rgb(var(--sa-light-900) / <alpha-value>)',
          950: 'rgb(var(--sa-light-950) / <alpha-value>)'
        },
        constructive: {
          50: 'rgb(var(--sa-constructive-50) / <alpha-value>)',
          100: 'rgb(var(--sa-constructive-100) / <alpha-value>)',
          200: 'rgb(var(--sa-constructive-200) / <alpha-value>)',
          300: 'rgb(var(--sa-constructive-300) / <alpha-value>)',
          400: 'rgb(var(--sa-constructive-400) / <alpha-value>)',
          500: 'rgb(var(--sa-constructive-500) / <alpha-value>)',
          600: 'rgb(var(--sa-constructive-600) / <alpha-value>)',
          700: 'rgb(var(--sa-constructive-700) / <alpha-value>)',
          800: 'rgb(var(--sa-constructive-800) / <alpha-value>)',
          900: 'rgb(var(--sa-constructive-900) / <alpha-value>)',
          950: 'rgb(var(--sa-constructive-950) / <alpha-value>)'
        },
        destructive: {
          50: 'rgb(var(--sa-destructive-50) / <alpha-value>)',
          100: 'rgb(var(--sa-destructive-100) / <alpha-value>)',
          200: 'rgb(var(--sa-destructive-200) / <alpha-value>)',
          300: 'rgb(var(--sa-destructive-300) / <alpha-value>)',
          400: 'rgb(var(--sa-destructive-400) / <alpha-value>)',
          500: 'rgb(var(--sa-destructive-500) / <alpha-value>)',
          600: 'rgb(var(--sa-destructive-600) / <alpha-value>)',
          700: 'rgb(var(--sa-destructive-700) / <alpha-value>)',
          800: 'rgb(var(--sa-destructive-800) / <alpha-value>)',
          900: 'rgb(var(--sa-destructive-900) / <alpha-value>)',
          950: 'rgb(var(--sa-destructive-950) / <alpha-value>)'
        },
        info: {
          50: 'rgb(var(--sa-info-50) / <alpha-value>)',
          100: 'rgb(var(--sa-info-100) / <alpha-value>)',
          200: 'rgb(var(--sa-info-200) / <alpha-value>)',
          300: 'rgb(var(--sa-info-300) / <alpha-value>)',
          400: 'rgb(var(--sa-info-400) / <alpha-value>)',
          500: 'rgb(var(--sa-info-500) / <alpha-value>)',
          600: 'rgb(var(--sa-info-600) / <alpha-value>)',
          700: 'rgb(var(--sa-info-700) / <alpha-value>)',
          800: 'rgb(var(--sa-info-800) / <alpha-value>)',
          900: 'rgb(var(--sa-info-900) / <alpha-value>)',
          950: 'rgb(var(--sa-info-950) / <alpha-value>)'
        },
        callout: {
          50: 'rgb(var(--sa-callout-50) / <alpha-value>)',
          100: 'rgb(var(--sa-callout-100) / <alpha-value>)',
          200: 'rgb(var(--sa-callout-200) / <alpha-value>)',
          300: 'rgb(var(--sa-callout-300) / <alpha-value>)',
          400: 'rgb(var(--sa-callout-400) / <alpha-value>)',
          500: 'rgb(var(--sa-callout-500) / <alpha-value>)',
          600: 'rgb(var(--sa-callout-600) / <alpha-value>)',
          700: 'rgb(var(--sa-callout-700) / <alpha-value>)',
          800: 'rgb(var(--sa-callout-800) / <alpha-value>)',
          900: 'rgb(var(--sa-callout-900) / <alpha-value>)',
          950: 'rgb(var(--sa-callout-950) / <alpha-value>)'
        },
        accent: {
          1: 'rgb(var(--sa-accent-1) / <alpha-value>)',
          2: 'rgb(var(--sa-accent-2) / <alpha-value>)',
          3: 'rgb(var(--sa-accent-3) / <alpha-value>)',
          4: 'rgb(var(--sa-accent-4) / <alpha-value>)',
          5: 'rgb(var(--sa-accent-5) / <alpha-value>)',
          6: 'rgb(var(--sa-accent-6) / <alpha-value>)',
          7: 'rgb(var(--sa-accent-7) / <alpha-value>)',
          8: 'rgb(var(--sa-accent-8) / <alpha-value>)',
          9: 'rgb(var(--sa-accent-9) / <alpha-value>)',
          10: 'rgb(var(--sa-accent-10) / <alpha-value>)'
        }
      },
      keyframes: {
        shimmer: {
          '0%': {
            'background-position': '-100% 0'
          },
          '100%': {
            'background-position': '250% 0'
          }
        },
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
        shimmer: 'shimmer 2s linear infinite',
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
