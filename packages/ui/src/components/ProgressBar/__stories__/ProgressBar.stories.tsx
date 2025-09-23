import type { Meta, StoryObj } from '@storybook/nextjs';
import React from 'react';
import { Progressbar } from '../Progressbar';

const meta = {
  title: 'Feedback/Progressbar',
  component: Progressbar,
  decorators: [(Story) => <div style={{ width: 300 }}>{Story()}</div>],
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    percentage: 50
  }
} satisfies Meta<typeof Progressbar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
