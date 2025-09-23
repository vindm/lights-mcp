import type { Meta, StoryObj } from '@storybook/nextjs';
import { TimeStamp } from '../TimeStamp';

const meta = {
  title: 'Data Display/TimeStamp',
  component: TimeStamp,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof TimeStamp>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
