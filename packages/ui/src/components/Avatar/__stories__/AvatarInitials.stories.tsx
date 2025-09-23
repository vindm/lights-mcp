import type { Meta, StoryObj } from '@storybook/nextjs';
import { AvatarInitials } from '../AvatarInitials';

const meta = {
  title: 'Data Display/Avatar/AvatarInitials',
  component: AvatarInitials,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    name: 'John Doe',
    size: 'md',
    id: 123
  }
} satisfies Meta<typeof AvatarInitials>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
