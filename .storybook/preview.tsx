import React from 'react';

import isChromatic from 'chromatic/isChromatic';
import type { Preview } from '@storybook/react';
import '../src/styles/globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { http, HttpResponse } from 'msw';
import {
  mockContentItemPaginationMeta,
  mockContentItemSummary,
  mockModalFields
} from '../packages/ui/src/utils/test-utils/mocks/adBreakdownTableMocks';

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
    },
    msw: {
      handlers: [
        http.get('/api/data/fields', () => {
          return HttpResponse.json(mockModalFields);
        }),
        http.post('/api/content-item/*/pagination-meta', () => {
          return HttpResponse.json(mockContentItemPaginationMeta);
        }),
        http.post('/api/content-item/*/summary', () => {
          return HttpResponse.json(mockContentItemSummary);
        })
      ]
    }
  },
  loaders: isChromatic() && document.fonts ? [fontLoader, mswLoader] : [mswLoader],
  decorators
};

export default preview;
