import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Skeleton } from '../Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  decorators: [(Story) => <div style={{ height: '20px', width: '200px' }}>{Story()}</div>],
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    wFull: true
  }
} satisfies Meta<typeof Skeleton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
