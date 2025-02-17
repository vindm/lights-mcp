import { renderHook } from '@testing-library/react';

import { useIsSSR } from 'react-aria';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { getSelectedRows, useTableData } from '../../useTableData';

jest.mock('../../../../queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery');
jest.mock('react-aria', () => ({
  useIsSSR: jest.fn()
}));

const mockUseAdBreakdownResultQuery = useAdBreakdownResultQuery as jest.Mock;
const mockUseIsSSR = useIsSSR as jest.Mock;

describe('useTableData', () => {
  const model: AdBreakdownModel = {
    id: 'someId',
    modelData: {
      config: {
        selectedRows: ['row1', 'row2'],
        // @ts-expect-error - mock
        selectedVisualization: 'someVisualization',
        // @ts-expect-error - mock
        breakdown: 'someBreakdown',
        breakdowns: ['someBreakdown'],
        // @ts-expect-error - mock
        sort: [{ column: 'someColumn', direction: 'asc' }]
      },
      // @ts-expect-error - mock
      pagination: { pageNumber: 0 }
    },
    setSelectedRows: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns isLoading as true when isLoading is true', () => {
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: null,
      isLoading: true,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    const { result } = renderHook(() => useTableData({ model }));

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
  });

  it('returns isLoading as true when SSR is true', () => {
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(true);

    const { result } = renderHook(() => useTableData({ model }));

    expect(result.current.isLoading).toBe(true);
  });

  it('returns isLoading as true when isWaiting is true', () => {
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isWaiting: true,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    const { result } = renderHook(() => useTableData({ model }));

    expect(result.current.isLoading).toBe(true);
  });

  it('returns isLoading as true when model.id is not available', () => {
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    // @ts-expect-error - mock
    const { result } = renderHook(() => useTableData({ model: { ...model, id: undefined } }));

    expect(result.current.isLoading).toBe(true);
  });

  it('returns correct data when there is an error', () => {
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: null,
      isLoading: false,
      isWaiting: false,
      isError: true
    });
    mockUseIsSSR.mockReturnValue(false);

    const { result } = renderHook(() => useTableData({ model }));

    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(true);
  });

  it('returns correct data when data is available', () => {
    const mockData = { result: [{ someBreakdown: 'row1' }], completed: true };
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockData,
      isLoading: false,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    const { result } = renderHook(() => useTableData({ model }));

    expect(result.current.data).toEqual(mockData);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it('returns selected rows correctly when selectedRows is defined', () => {
    const mockData = {
      result: [{ someBreakdown: 'row1' }, { someBreakdown: 'row2' }],
      completed: true
    };
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockData,
      isLoading: false,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    renderHook(() =>
      useTableData({
        model
      })
    );

    expect(model.setSelectedRows).not.toHaveBeenCalledWith(['row1', 'row2']);
  });

  it('sets selected rows correctly when selectedRows is undefined', () => {
    const mockData = {
      result: [{ someBreakdown: 'row1' }, { someBreakdown: 'row2' }],
      completed: true
    };
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockData,
      isLoading: false,
      isWaiting: false,
      isError: false
    });
    mockUseIsSSR.mockReturnValue(false);

    renderHook(() =>
      useTableData({
        model: {
          ...model,
          modelData: {
            ...model.modelData,
            config: { ...model.modelData.config, selectedRows: undefined }
          }
        }
      })
    );

    expect(model.setSelectedRows).toHaveBeenCalledWith(['row1', 'row2']);
  });
});

describe('useTableData - getSelectedRows', () => {
  it('returns selected rows correctly', () => {
    const data = [
      { someBreakdown: 'row1' },
      { someBreakdown: 'row2' },
      { someBreakdown: 'row3' },
      { someBreakdown: 'row4' },
      { someBreakdown: 'row5' }
    ];

    const breakdown = 'someBreakdown';
    const sort = { column: 'someBreakdown', direction: 'asc' };
    const defaultSelectedCount = 2;
    const lastResponseItems = { current: 'row1 | row2' };

    const selectedRows = getSelectedRows(
      data,
      // @ts-expect-error - mock
      [breakdown],
      sort,
      defaultSelectedCount,
      lastResponseItems
    );

    expect(selectedRows).toEqual(['row1', 'row2']);
  });

  it('returns selected rows correctly when lastResponseItems is empty', () => {
    const data = [
      { someBreakdown: 'row1' },
      { someBreakdown: 'row2' },
      { someBreakdown: 'row3' },
      { someBreakdown: 'row4' },
      { someBreakdown: 'row5' }
    ];
    const breakdown = 'someBreakdown';
    const sort = { column: 'someBreakdown', direction: 'asc' };
    const defaultSelectedCount = 2;
    const lastResponseItems = { current: '' };

    const selectedRows = getSelectedRows(
      data,
      // @ts-expect-error - mock
      [breakdown],
      sort,
      defaultSelectedCount,
      lastResponseItems
    );

    expect(selectedRows).toEqual(['row1', 'row2']);
  });

  it('returns selected rows correctly when lastResponseItems is not empty', () => {
    const data = [
      { someBreakdown: 'row1' },
      { someBreakdown: 'row2' },
      { someBreakdown: 'row3' },
      { someBreakdown: 'row4' },
      { someBreakdown: 'row5' }
    ];
    const breakdown = 'someBreakdown';
    const sort = { column: 'someBreakdown', direction: 'asc' };
    const defaultSelectedCount = 2;
    const lastResponseItems = { current: 'row1 | row2 | row3' };

    const selectedRows = getSelectedRows(
      data,
      // @ts-expect-error - mock
      [breakdown],
      sort,
      defaultSelectedCount,
      lastResponseItems
    );

    expect(selectedRows).toEqual(['row1', 'row2', 'row3']);
  });

  it('returns empty rows when breakdown is undefined', () => {
    const data = [
      { someBreakdown: 'row1' },
      { someBreakdown: 'row2' },
      { someBreakdown: 'row3' },
      { someBreakdown: 'row4' },
      { someBreakdown: 'row5' }
    ];
    const breakdown = undefined;
    const sort = { column: 'someBreakdown', direction: 'asc' };
    const defaultSelectedCount = 2;
    const lastResponseItems = { current: 'row1 | row2' };

    const selectedRows = getSelectedRows(
      data,
      // @ts-expect-error - mock
      [breakdown].filter(Boolean),
      sort,
      defaultSelectedCount,
      lastResponseItems
    );

    expect(selectedRows).toEqual([]);
  });
});
