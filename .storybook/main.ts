import type { StorybookConfig } from '@storybook/nextjs';

const config: StorybookConfig = {
  stories: [
    '../packages/**/*.mdx',
    '../packages/**/*.stories.@(js|jsx|mjs|ts|tsx)',
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@chromatic-com/storybook',
    '@storybook/addon-interactions'
  ],
  framework: {
    name: '@storybook/nextjs',
    options: {}
  },
  webpackFinal: async (config) => {
    if (!config.resolve) config.resolve = {};
    if (!config.resolve.alias) config.resolve.alias = {};

    // Replace mixpanel in Storybook/Chromatic with a no-op mock
    config.resolve.alias['mixpanel-browser'] = require('path').resolve(
      __dirname,
      './mocks/mixpanel-browser.ts'
    );

    return config;
  },
  features: {
    experimentalRSC: true
  },
  staticDirs: ['../public']
};

export default config;
