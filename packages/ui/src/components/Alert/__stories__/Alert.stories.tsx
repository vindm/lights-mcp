import type { Meta, StoryObj } from '@storybook/nextjs';
import { Alert } from '../Alert';

const meta = {
  title: 'Feedback/Alert',
  component: Alert,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: { size: 'sm', children: 'Alert Text', color: 'callout', weight: 'solid' }
} satisfies Meta<typeof Alert>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
