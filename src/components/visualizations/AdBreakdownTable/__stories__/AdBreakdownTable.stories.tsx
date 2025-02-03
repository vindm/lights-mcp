import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import { HttpResponse, http } from 'msw';
import React from 'react';
import { useDataWithComparison } from '#/src/components/visualizations/useVisualizationData/useDataWithComparison';
import { useAdBreakdownModel } from '#/src/hooks/AdBreakdownModel/useAdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { mockAdBreakdownResultQueryRes } from '#/src/utils/test-utils/mocks/mockAdBreakdownResultQueryRes';
import { mockContentItem } from '#/src/utils/test-utils/mocks/mockContentItemQueryRes';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { mockGetModelFieldsQueryRes } from '#/src/utils/test-utils/mocks/mockGetModelFieldsQueryRes';
import { useSelectedColumns } from '../../useSelectedColumnsState';
import { useTableData } from '../../useTableData';
import { AdBreakdownTable } from '../AdBreakdownTable';

const noop = () => null;

const meta = {
  title: 'Data Display/Ad Breakdown Table',
  component: AdBreakdownTable,
  parameters: {
    msw: {
      handlers: [
        http.get('/api/data/fields', () => {
          return HttpResponse.json(mockGetModelFieldsQueryRes);
        }),
        http.get('/api/content-item/:id', () => {
          return HttpResponse.json(mockContentItem);
        }),
        http.post('/api/content-item/:id/answer', () => {
          return HttpResponse.json(mockAdBreakdownResultQueryRes);
        })
      ]
    }
  },
  tags: ['autodocs'],
  args: {
    disabled: false,
    countAdId: 10,
    openData: noop,
    openMedia: noop,
    width: 1100
  }
} satisfies Meta<typeof AdBreakdownTable>;

export default meta;

type Story = StoryObj<typeof AdBreakdownTable>;

const Template: StoryFn<typeof AdBreakdownTable> = (args) => {
  const specs = mock.adBreakdownSpecs();

  const model = useAdBreakdownModel(
    '123',
    {
      ...specs,
      visualizations: undefined,
      visualization: specs?.visualizations?.common || specs?.visualization
    },
    noop
  );

  const { data, isError, isLoading, selectedRowsLimit, selectedColumnsLimit } = useTableData({
    model,
    disabled: false
  });
  const { data: dataWithCompare, isLoading: isComparisonLoading } = useDataWithComparison({
    model,
    isPublic: false,
    type: ChartType.TABLE,
    data
  });

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  return (
    <AdBreakdownTable
      {...args}
      model={model}
      data={dataWithCompare}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      isError={isError}
      isLoading={isLoading || isComparisonLoading}
      selectedRowsLimit={selectedRowsLimit}
      selectedColumnsLimit={selectedColumnsLimit}
    />
  );
};

export const Default: Story = {
  render: Template
};

export const Disabled: Story = {
  render: Template,
  args: {
    disabled: true
  }
};

export const Width: Story = {
  render: Template,
  args: {
    width: 800
  }
};
