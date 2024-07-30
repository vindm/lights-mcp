import React from 'react';

import isChromatic from 'chromatic/isChromatic';
import type { Preview } from '@storybook/react';
import '../src/styles/globals.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { initialize, mswLoader } from 'msw-storybook-addon';
import { http, HttpResponse } from 'msw';
import { mockModalFields } from '../src/components/visualizations/AdBreakdownTable/mock';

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
          return HttpResponse.json({
            pageSize: 20,
            maxPage: 11,
            count: 214
          });
        }),
        http.post('/api/content-item/*/summary', () => {
          return HttpResponse.json({
            spend: {
              sum: 276102.24,
              goalDirection: 'HIGHER',
              avg: 1290.197383178
            },
            clicks: {
              sum: 65718,
              goalDirection: 'HIGHER',
              avg: 307.093458
            },
            reach: {
              sum: 5144954,
              goalDirection: 'HIGHER',
              avg: 24041.841121
            },
            countAdId: {
              sum: 330,
              goalDirection: 'HIGHER',
              avg: 1.542056
            },
            thumbstop: {
              avg: 0.125983913,
              goalDirection: 'HIGHER'
            },
            video30sWatched: {
              sum: 98755,
              goalDirection: 'HIGHER',
              avg: 1473.955223881
            },
            leads: {
              sum: 764,
              goalDirection: 'HIGHER',
              avg: 15.28
            },
            impressions: {
              sum: 5923923,
              goalDirection: 'HIGHER',
              avg: 27681.883178
            },
            videoViews: {
              sum: 746319,
              goalDirection: 'HIGHER',
              avg: 10085.391891892
            },
            thruPlays: {
              sum: 174020,
              goalDirection: 'HIGHER',
              avg: 2416.944444444
            },
            ctr: {
              avg: 0.011094,
              goalDirection: 'HIGHER'
            },
            leadsCP: {
              avg: 361.390366492,
              goalDirection: 'HIGHER'
            },
            roas: {
              avg: 1.369787004,
              goalDirection: 'HIGHER'
            },
            purchaseCR: {
              avg: 0.01010377674,
              goalDirection: 'HIGHER'
            },
            frequency: {
              avg: 1.151404,
              goalDirection: 'HIGHER'
            },
            cpm: {
              avg: 46.608006215,
              goalDirection: 'HIGHER'
            }
          });
        })
      ]
    }
  },
  loaders: isChromatic() && document.fonts ? [fontLoader, mswLoader] : [mswLoader],
  decorators
};

export default preview;
