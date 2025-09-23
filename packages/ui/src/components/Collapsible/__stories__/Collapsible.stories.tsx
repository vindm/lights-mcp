import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import { Button } from '../../Button';
import { Collapsible } from '../Collapsible';

const meta = {
  title: 'Overlays/Collapsible',
  component: Collapsible,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {}
} satisfies Meta<typeof Collapsible>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(!isOpen)}>Toggle</Button>
        <Collapsible {...args} expanded={isOpen} />
      </>
    );
  },
  args: {
    children: 'Content'
  }
};
