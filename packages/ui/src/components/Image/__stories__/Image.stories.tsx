import type { Meta, StoryObj } from '@storybook/nextjs';
import { Image } from '../Image';

const meta = {
  title: 'Data Display/Image',
  component: Image,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    src: '/illustrations/connection.png',
    width: 200,
    height: 200
  }
} satisfies Meta<typeof Image>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
