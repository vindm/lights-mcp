import type { Meta, StoryObj } from '@storybook/react';
import { Video } from '../Video';

const meta = {
  title: 'Data Display/Video',
  component: Video,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof Video>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
