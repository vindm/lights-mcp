import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Select } from '../Select';

const meta = {
  title: 'Components/Select',
  component: Select,

  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    options: [
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { value: '3', label: 'Option 3' }
    ],
    value: '1',
    label: 'Select Label',
    onChange: fn()
  }
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
