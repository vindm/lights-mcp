import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import { Pagination } from '../Pagination';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,

  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    total: 100,
    pageIndex: 1,
    pageSize: 10,
    onChange: fn()
  }
} satisfies Meta<typeof Pagination>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
