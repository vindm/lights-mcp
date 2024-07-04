import isChromatic from 'chromatic/isChromatic';
import type { Preview } from '@storybook/react';
import '../src/styles/globals.css';

if (isChromatic()) {
  // Mock date so snapshots from components that rely on current date do not fail
  const timemachine = require('timemachine');

  timemachine.config({
    dateString: 'July 4, 2024 13:12:59'
  });
}

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    }
  }
};

export default preview;
