import type { Meta, StoryObj } from '@storybook/nextjs';
import { Loader } from '../Loader';

const meta = {
  title: 'Feedback/Loader',
  component: Loader,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof Loader>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
