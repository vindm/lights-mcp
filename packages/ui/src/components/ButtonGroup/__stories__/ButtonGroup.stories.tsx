import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { ButtonGroup } from '../ButtonGroup';

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    color: 'primary',
    options: [
      {
        id: '1',
        label: 'Option 1'
      },
      {
        id: '2',
        label: 'Option 2'
      }
    ],
    value: '1',
    onChange: fn()
  }
} satisfies Meta<typeof ButtonGroup>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
