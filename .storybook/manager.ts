import { addons } from '@storybook/addons';
import { create } from '@storybook/theming/create';
import logo from './public/logo.svg';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Superads',
    brandImage: logo,
    brandUrl: 'https://superads.ai/',
    fontBase: '"Inter", sans-serif',
    appBg: '#f7f9f2',
    appBorderColor: '#f7f9f2',
    barBg: '#f7f9f2'
  })
});
