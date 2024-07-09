import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import React from 'react';
import { Tooltip } from '../Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    title: 'Tooltip',
    id: 'tooltip'
  }
} satisfies Meta<typeof Tooltip>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof Tooltip> = (args) => (
  <>
    <div data-tooltip-id='tooltip'>Hover me</div>
    <Tooltip {...args} />
  </>
);

export const Default: Story = {
  render: Template
};
