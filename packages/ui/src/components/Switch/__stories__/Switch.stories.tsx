import type { Meta, StoryObj } from '@storybook/nextjs';
import { Switch } from '../Switch';

const meta = {
  title: 'Inputs/Switch',
  component: Switch,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    children: 'Switch'
  }
} satisfies Meta<typeof Switch>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
