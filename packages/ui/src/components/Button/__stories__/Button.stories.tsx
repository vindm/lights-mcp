import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    color: 'primary',
    children: 'Button',
    weight: 'solid',
    size: 'md',
    isDisabled: false,
    isLoading: false,
    isStatic: false,
    isActive: false,
    plain: false,
    noBorder: false,
    disableExtraIconPadding: false,
    href: '',
    tip: '',
    tipProps: {},
    icon: null,
    iconProps: {},
    className: ''
  }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
