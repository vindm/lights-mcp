import { getAllLimitedVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { ChartType } from '#/packages/model/types/ChartType';
import { getAdBreakdownResultQueryConfig } from '../getAdBreakdownResultQueryHash';

jest.mock(
  '../../../../model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns'
);

describe('getAdBreakdownResultQueryConfig', () => {
  const mockSpecs = {
    pagination: { page: 1, pageSize: 10 },
    config: {
      selectedVisualization: ChartType.TABLE,
      selectedRows: ['row1', 'row2']
    },
    columns: ['column1', 'column2']
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return correct config for ChartType.TABLE', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = getAdBreakdownResultQueryConfig(mockSpecs, ChartType.TABLE);

    expect(result).toEqual({
      pagination: mockSpecs.pagination,
      config: {
        ...mockSpecs.config,
        selectedVisualization: undefined,
        selectedRows: undefined
      },
      visualization: mockSpecs.columns
    });
  });

  it('should return correct config for other ChartType values', () => {
    const mockVisualizationColumns = ['column3', 'column4'];
    (getAllLimitedVisualizationColumns as jest.Mock).mockReturnValue(mockVisualizationColumns);

    // @ts-expect-error - we don't need to provide all properties
    const result = getAdBreakdownResultQueryConfig(mockSpecs, ChartType.BAR);

    expect(result).toEqual({
      config: {
        ...mockSpecs.config,
        selectedVisualization: undefined
      },
      visualization: mockVisualizationColumns
    });

    expect(getAllLimitedVisualizationColumns).toHaveBeenCalledWith(mockSpecs, ChartType.BAR);
  });

  it('should handle default selectedVisualization value', () => {
    // @ts-expect-error - we don't need to provide all properties
    const result = getAdBreakdownResultQueryConfig(mockSpecs);

    expect(result).toEqual({
      pagination: mockSpecs.pagination,
      config: {
        ...mockSpecs.config,
        selectedVisualization: undefined,
        selectedRows: undefined
      },
      visualization: mockSpecs.columns
    });
  });
});
