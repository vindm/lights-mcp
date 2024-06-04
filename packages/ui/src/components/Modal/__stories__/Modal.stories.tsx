import type { Meta, StoryObj } from '@storybook/react';
import { fn } from '@storybook/test';
import React from 'react';
import { Modal } from '../Modal';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  decorators: [
    (Story) => (
      <div style={{ height: '100vh', width: '100%', textAlign: 'center', transform: 'scale(1)' }}>
        {Story()}
      </div>
    )
  ],
  parameters: {
    docs: {
      story: {
        inline: false,
        iframeHeight: '750px'
      }
    }
  },
  tags: ['autodocs'],
  args: {
    show: true,
    title: 'Modal Title',
    children: 'Modal Content',
    onClose: fn()
  }
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
