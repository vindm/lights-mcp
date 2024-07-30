import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import { useTableData } from '../../useTableData';
import { AdBreakdownTable } from '../AdBreakdownTable';
import { mockAdBreakdownTableModel, mockData } from '../mock';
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
