import type { Meta, StoryObj } from '@storybook/react';
import { RangeCalendar } from '../RangeCalendar';

const meta = {
  title: 'Data Display/Calendar/RangeCalendar',
  component: RangeCalendar,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof RangeCalendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
