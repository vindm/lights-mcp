import type { Meta, StoryObj } from '@storybook/react';
import { Image } from '../Image';

const meta = {
  title: 'Data Display/Image',
  component: Image,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    src: '/illustartions/connection.png',
    width: 200
  }
} satisfies Meta<typeof Image>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
