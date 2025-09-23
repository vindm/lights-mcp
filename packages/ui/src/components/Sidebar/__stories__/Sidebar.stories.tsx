import type { Meta, StoryObj } from '@storybook/nextjs';
import React from 'react';
import { fn } from 'storybook/test';
import { Sidebar } from '../Sidebar';

const meta = {
  title: 'Overlays/Sidebar',
  component: Sidebar,
  decorators: [
    (Story) => (
      <div style={{ height: '100vh', width: '100%', textAlign: 'center', transform: 'scale(1)' }}>
        {Story()}
      </div>
    )
  ],
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: '750px'
      }
    }
  },
  tags: ['autodocs'],
  args: {
    show: true,
    title: 'Sidebar Title',
    children: 'Sidebar Content',
    onClose: fn()
  }
} satisfies Meta<typeof Sidebar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
