import type { Meta, StoryObj } from '@storybook/nextjs';
import { TextInput } from '../TextInput';

const meta = {
  title: 'Inputs/TextInput',
  component: TextInput,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof TextInput>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
