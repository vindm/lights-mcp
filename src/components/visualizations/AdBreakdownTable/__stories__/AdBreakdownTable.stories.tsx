import type { Meta, StoryFn, StoryObj } from '@storybook/react';
import { HttpResponse, http } from 'msw';
import React, { useEffect } from 'react';
import { useAdBreakdownModel } from '#/packages/model/hooks/AdBreakdownModel/useAdBreakdownModel';
import { Workspace } from '#/packages/workspace/types/Workspace';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { mockAdBreakdownResultQueryRes } from '#/src/utils/test-utils/mocks/mockAdBreakdownResultQueryRes';
import { mockContentItem } from '#/src/utils/test-utils/mocks/mockContentItemQueryRes';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { mockGetModelFieldsQueryRes } from '#/src/utils/test-utils/mocks/mockGetModelFieldsQueryRes';
import { mockWorkspaceData } from '#/src/utils/test-utils/mocks/mockWorkspaceData';
import { useSelectedColumns } from '../../useSelectedColumnsState';
import { useTableData } from '../../useVisualizationData/useTableData';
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
        }),
        http.get('/api/workspace/:id', () => {
          return HttpResponse.json(mockWorkspaceData);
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
  const [, setWorkspace] = useWorkspace();

  useEffect(() => {
    setWorkspace({
      id: mockWorkspaceData.id,
      name: mockWorkspaceData.name
    } as Workspace);
  }, []);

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

  const [selectedColumns, setSelectedColumns] = useSelectedColumns({ model });

  return (
    <AdBreakdownTable
      {...args}
      model={model}
      data={data}
      selectedColumns={selectedColumns}
      setSelectedColumns={setSelectedColumns}
      isError={isError}
      isLoading={isLoading}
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
