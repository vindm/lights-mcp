import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { EMPTY_DATA, VisualizationState } from '../../types';
import { filterVisualizationDataBySelectedRows } from '../filterVisualizationDataBySelectedRows';

describe('filterVisualizationDataBySelectedRows', () => {
  // @ts-expect-error - mock
  const mockData: AdBreakdownResult = {
    result: [
      { id: '1', campaignName: 'Campaign 1', spend: 100 },
      { id: '2', campaignName: 'Campaign 2', spend: 200 },
      { id: '3', campaignName: 'Campaign 3', spend: 300 }
    ]
  };

  it('should filter data by selectedRows and loadedBreakdown', () => {
    const state: VisualizationState = {
      selectedRows: ['Campaign 1', 'Campaign 3'],
      // @ts-expect-error - mock
      loadedBreakdowns: ['campaignName']
      // other state properties
    };

    const filteredData = filterVisualizationDataBySelectedRows(mockData, state);
    expect(filteredData).toEqual([
      { id: '1', campaignName: 'Campaign 1', spend: 100 },
      { id: '3', campaignName: 'Campaign 3', spend: 300 }
    ]);
  });

  it('should return empty data when loadedBreakdown is not present', () => {
    const state: VisualizationState = {
      selectedRows: ['Campaign 1', 'Campaign 3'],
      // @ts-expect-error - mock
      loadedBreakdowns: undefined
      // other state properties
    };

    const filteredData = filterVisualizationDataBySelectedRows(mockData, state);
    expect(filteredData).toEqual(EMPTY_DATA);
  });

  it('should return all data when selectedRows is not defined', () => {
    const state: VisualizationState = {
      selectedRows: undefined,
      // @ts-expect-error - mock
      loadedBreakdowns: ['campaignName']
      // other state properties
    };

    const filteredData = filterVisualizationDataBySelectedRows(mockData, state);
    expect(filteredData).toEqual(mockData.result);
  });

  it('should return empty data when data is undefined', () => {
    const state: VisualizationState = {
      selectedRows: ['Campaign 1', 'Campaign 3'],
      // @ts-expect-error - mock
      loadedBreakdown: ['campaignName']
      // other state properties
    };

    // @ts-expect-error - mock
    const filteredData = filterVisualizationDataBySelectedRows(undefined, state);
    expect(filteredData).toEqual(EMPTY_DATA);
  });

  it('should return empty data when data is empty', () => {
    const state: VisualizationState = {
      selectedRows: ['Campaign 1', 'Campaign 3'],
      // @ts-expect-error - mock
      loadedBreakdown: ['campaignName']
      // other state properties
    };

    // @ts-expect-error - mock
    const filteredData = filterVisualizationDataBySelectedRows({ result: [] }, state);
    expect(filteredData).toEqual(EMPTY_DATA);
  });
});
