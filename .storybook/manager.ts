import { addons } from '@storybook/addons';
import { create } from '@storybook/theming/create';
import logo from './public/logo.svg';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'SuperAds',
    brandImage: logo,
    brandUrl: 'https://superads.ai/',
    fontBase: '"Raleway", sans-serif',
    appBg: '#FCF9EF',
    appBorderColor: '#FCF9EF',
    barBg: '#FCF9EF'
  })
});
