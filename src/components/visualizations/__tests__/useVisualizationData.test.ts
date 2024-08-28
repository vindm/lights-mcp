import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { mockAdBreakdownResultQueryRes } from '#/src/utils/test-utils/mocks/mockAdBreakdownResultQueryRes';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { IUseVisualizationDataProps, useVisualizationData } from '../useVisualizationData';

jest.mock('../../../hooks/useWorkspaceAdsAccount');
jest.mock('../../../hooks/useModelFields');
jest.mock('../../../queries/useAdBreakdownResultQuery', () => ({
  useAdBreakdownResultQuery: jest.fn()
}));

const mockUseWorkspaceAdsAccount = useWorkspaceAdsAccount as jest.Mock;
const mockUseModelFields = useModelFields as jest.Mock;
const mockUseAdBreakdownResultQuery = useAdBreakdownResultQuery as jest.Mock;

describe('useVisualizationData', () => {
  const mockModel = mock.adBreakdownModel(true);

  const mockProps: IUseVisualizationDataProps = {
    data: undefined,
    model: mockModel as AdBreakdownModel,
    type: ChartType.BAR,
    selectedColumns: ['spend', 'clicks', 'reach'],
    enabled: true,
    publicMode: false
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseWorkspaceAdsAccount.mockReturnValue({ id: 'test-account-id' });
    mockUseModelFields.mockReturnValue({ modelFieldsMap: new Map() });
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: { result: [] },
      isLoading: false,
      isError: false,
      isWaiting: false
    });
  });

  it('should return correct object structure correctly', () => {
    const { result } = renderHook(() => useVisualizationData(mockProps));

    expect(result.current).toEqual(
      expect.objectContaining({
        includeThumbnail: expect.any(Boolean),
        adsAccountId: 'test-account-id',
        selectedRows: expect.any(Array),
        loadedBreakdown: expect.any(String),
        visualization: expect.any(Object),
        xAxisColumns: expect.any(Array),
        yAxisColumns: expect.any(Array),
        seriesAxisColumns: expect.any(Array),
        selectedColumns: expect.any(Array),
        data: expect.any(Array),
        isError: expect.any(Boolean),
        isEmpty: expect.any(Boolean),
        isEmptyFiltered: expect.any(Boolean),
        showPlaceholder: expect.any(Boolean),
        isProcessing: expect.any(Boolean),
        isLoading: expect.any(Boolean),
        settingsModel: expect.any(Object)
      })
    );
  });

  it('should reuse table data when initialData is passed & canUseTableData is true', () => {
    const mockInitialData = { result: mockAdBreakdownResultQueryRes.result };
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, data: mockInitialData })
    );

    // Check if initialData is used
    expect(result.current.data).toEqual(
      // @todo add tests for loadedBreakdown & selectedRows used to filter data
      mockInitialData.result.filter((datum) =>
        result.current.loadedBreakdown
          ? result.current.selectedRows?.includes(datum[result.current.loadedBreakdown])
          : false
      )
    );
  });

  it('should load chart data when initialData is passed & canUseTableData is false', () => {
    const mockInitialData = { result: mockAdBreakdownResultQueryRes.result };
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Make canUseTableData return false
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    // Mock a scenario where canUseTableData would be false
    const mockModel = {
      ...mockProps.model,
      modelData: {
        ...mockProps.model.modelData,
        config: {
          ...mockProps.model.modelData.config,
          breakdown: 'id',
          selectedRows: ['2']
        }
      }
    };

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, data: mockInitialData, model: mockModel })
    );

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData.result);
  });

  it('should set data to loadedData when initialData is undefined & canUseTableData is false', () => {
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Make canUseTableData return false
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    // Mock a scenario where canUseTableData would be false
    const mockModel = {
      ...mockProps.model,
      modelData: {
        ...mockProps.model.modelData,
        config: {
          ...mockProps.model.modelData.config,
          breakdown: 'id',
          selectedRows: ['2']
        }
      }
    };

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, model: mockModel })
    );

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData.result);
  });
});
