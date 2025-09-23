import type { Meta, StoryObj } from '@storybook/nextjs';
import { CustomDimensionType } from '#/packages/custom-dimension/types/CustomDimension';
import { CustomDimensionsEmptyList, CustomDimensionsList } from '../DimensionsList';

const meta: Meta<typeof CustomDimensionsList> = {
  title: 'Components/CustomDimension/DimensionsList',
  component: CustomDimensionsList
};

export default meta;
type Story = StoryObj<typeof CustomDimensionsList>;

const sampleDimensions = [
  {
    id: '1',
    workspaceId: 'workspace-1',
    name: 'Campaign ID',
    description: 'Unique identifier for campaigns',
    breakdownType: CustomDimensionType.GROUP_EXPRESSION,
    expressions: []
  },
  {
    id: '2',
    workspaceId: 'workspace-1',
    name: 'Customer Segment',
    description: 'Customer segmentation categories',
    breakdownType: CustomDimensionType.GROUP_EXPRESSION,
    expressions: []
  }
];

export const WithData: Story = {
  args: {
    data: sampleDimensions
  }
};

export const EmptyState: Story = {
  render: () => (
    <CustomDimensionsEmptyList
      triggerAddButton={() => {
        // eslint-disable-next-line no-console
        console.log('Add button clicked');
      }}
    />
  )
};
