import { FolderIcon } from '@heroicons/react/20/solid';
import type { Meta, StoryObj } from '@storybook/nextjs';
import { Icon } from '../Icon';

const meta = {
  title: 'Data Display/Icon',
  component: Icon,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    icon: FolderIcon
  }
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
