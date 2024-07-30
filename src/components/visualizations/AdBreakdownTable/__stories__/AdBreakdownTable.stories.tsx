import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import {
  mockAdBreakdownTableModel,
  mockData
} from '#/packages/ui/src/utils/test-utils/mocks/adBreakdownTableMocks';
import { AdBreakdownTable } from '../AdBreakdownTable';

const meta = {
  title: 'Data Display/Ad Breakdown Table',
  component: AdBreakdownTable,
  parameters: {},
  tags: ['autodocs']
} satisfies Meta<typeof AdBreakdownTable>;

export default meta;

type Story = StoryObj<typeof meta>;

const Template: StoryFn<typeof AdBreakdownTable> = (args) => {
  return <AdBreakdownTable {...args} />;
};

export const Default: Story = {
  render: Template,
  args: {
    model: mockAdBreakdownTableModel,
    data: mockData,
    width: 900,
    isLoading: false
  }
};
