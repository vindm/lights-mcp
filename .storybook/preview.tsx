import React from 'react';

import isChromatic from 'chromatic/isChromatic';
import type { Preview } from '@storybook/nextjs';
import '../src/styles/globals.css';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { withMockedProviders } from '../src/utils/test-utils/withMockedProviders';

initialize();

if (isChromatic()) {
  // Mock date so snapshots from components that rely on current date do not fail
  const timemachine = require('timemachine');

  timemachine.config({
    dateString: 'July 4, 2024 13:12:59'
  });
}

// https://www.chromatic.com/docs/resource-loading#loading-custom-fonts
const fontLoader = async () => ({
  fonts: await document.fonts.ready
});

const decorators = [(Story) => withMockedProviders(<Story />)];

const preview: Preview = {
  parameters: {
    nextjs: {
      appDirectory: true
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    options: {
      storySort: {
        method: 'alphabetical',
        includeName: true,
        order: [
          'Layout',
          'Inputs',
          'Buttons',
          'Navigation',
          'Feedback',
          'Overlays',
          'Data Display',
          'Typography',
          'Misc'
        ]
      }
    }
  },
  loaders: isChromatic() && document.fonts ? [fontLoader, mswLoader] : [mswLoader],
  decorators
};

export default preview;
