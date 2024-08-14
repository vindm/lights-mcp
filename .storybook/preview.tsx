import React from 'react';

import isChromatic from 'chromatic/isChromatic';
import type { Preview } from '@storybook/react';
import '../src/styles/globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initialize, mswLoader } from 'msw-storybook-addon';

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

const queryClient = new QueryClient();

const decorators = [
  (Story) => (
    <QueryClientProvider client={queryClient}>
      <Story />
    </QueryClientProvider>
  )
];

const preview: Preview = {
  parameters: {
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
