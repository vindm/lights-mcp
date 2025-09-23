import type { Meta, StoryFn, StoryObj } from '@storybook/nextjs';
import React from 'react';
import { Tab, TabList, Tabs } from '../Tabs';

const meta = {
  title: 'Navigation/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered'
  },
  tags: ['autodocs'],
  args: {
    children: 'Tabs'
  }
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof Tabs> = (args) => (
  <Tabs {...args}>
    <TabList>
      <Tab id={'account'}>Account</Tab>
      <Tab id={''}>Members</Tab>
      <Tab>Workspaces</Tab>
    </TabList>
  </Tabs>
);

export const Default: Story = {
  render: Template
};
