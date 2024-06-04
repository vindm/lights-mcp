import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import React from 'react';
import { Button } from '../../Button';
import { Toast } from '../Toast';
import { ToastProvider } from '../ToastProvider';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  decorators: [
    (Story) => (
      <div
        style={{
          height: '100vh',
          width: '100%',
          textAlign: 'center',
          transform: 'scale(1)',
          overflowY: 'hidden'
        }}
      >
        {Story()}
      </div>
    )
  ],
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: '350px'
      }
    }
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof Toast>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template = () => (
  <ToastProvider>
    {(state) => (
      <Button onClick={() => state.add({ title: 'Hello, world!', message: 'This is a toast' })}>
        Show Toast
      </Button>
    )}
  </ToastProvider>
);

// @ts-expect-error 'args' is declared here.
export const Default: Story = {
  render: Template
};
