import type { Meta, StoryObj } from '@storybook/nextjs';
import React from 'react';
import { Initials } from '../AvatarInitials';
import { AvatarStack } from '../AvatarStack';

const meta = {
  title: 'Data Display/Avatar/AvatarStack',
  component: AvatarStack,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    total: 5,
    limit: 5,
    children: [
      { id: 111, name: 'John Doe' },
      { id: 222, name: 'Steve Doe' },
      { id: 333, name: 'Ben Doe' },
      { id: 444, name: 'Dima Doe' },
      { id: 555, name: 'Carl Doe' }
    ].map((user) => (
      <Initials
        key={user.id}
        className={'outline outline-white shadow-md'}
        id={user.id}
        name={user.name}
      />
    ))
  }
} satisfies Meta<typeof AvatarStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
