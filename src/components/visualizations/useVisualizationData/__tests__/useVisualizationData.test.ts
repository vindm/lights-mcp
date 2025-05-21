import { useAdBreakdownResultQuery } from '#/packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { DEFAULT_SELECTED_ITEMS_COUNT } from '#/src/components/visualizations/utils';
import { mockAdBreakdownResultQueryRes } from '#/src/utils/test-utils/mocks/mockAdBreakdownResultQueryRes';
import { mockInitiatedAdBreakdownSpecs } from '#/src/utils/test-utils/mocks/mockAdBreakdownSpecs';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import {
  IUseVisualizationDataProps,
  IVisualizationData,
  useVisualizationData
} from '../useVisualizationData';

jest.mock('../../../../../packages/workspace/hooks/useWorkspaceAdsAccount');
jest.mock('../../../../../packages/model-field/hooks/useModelFieldsByAdsAccountIds');
jest.mock(
  '../../../../../packages/answer/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery',
  () => ({
    useAdBreakdownResultQuery: jest.fn()
  })
);

const mockUseWorkspaceAdsAccount = useWorkspaceAdsAccount as jest.Mock;
const mockUseModelFields = useModelFieldsByAdsAccountIds as jest.Mock;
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
        adsAccountIds: mockInitiatedAdBreakdownSpecs.config.adsAccountIds,
        selectedRows: expect.any(Array),
        breakdowns: expect.any(Array),
        loadedBreakdowns: expect.any(Array),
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
        dataSyncPercentage: expect.any(Number),
        isDataSyncCompleted: expect.any(Boolean),
        settingsModel: expect.any(Object)
      })
    );
  });

  it('should use initial data when columns are similar', () => {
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
      mockInitialData.result.slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
    );

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be false since needToLoadData is false
      enabled: false,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should use initial data when columns are similar and then load chart data when columns become different', async () => {
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };
    const mockLoadedData2 = {
      result: [
        {
          spend: 95218.49,
          clicks: 10714,
          reach: 1545282,
          countAdId: 23,
          campaignName: 'BoFu'
        },
        {
          spend: 67149.67,
          clicks: 6811,
          reach: 537305,
          countAdId: 50,
          campaignName: 'BoFu_ASC_ValueBased_US|Rest'
        },
        {
          spend: 51196.85,
          clicks: 4731,
          reach: 387941,
          countAdId: 50,
          campaignName: 'BoFu_ASC_ValueBased_US|CA'
        },
        {
          spend: 22189.61,
          clicks: 4038,
          reach: 411955,
          countAdId: 50,
          campaignName: 'BoFu_ASC_ValueBased_MainCountries'
        },
        {
          spend: 16064.47,
          clicks: 2117,
          reach: 142857,
          countAdId: 22,
          campaignName: 'BookCall_CreativeTest_ABO'
        },
        {
          spend: 15741.33,
          clicks: 8266,
          reach: 733064,
          countAdId: 31,
          campaignName: 'ToFu_Guide'
        },
        {
          spend: 11175.41,
          clicks: 1142,
          reach: 234387,
          countAdId: 25,
          campaignName: 'Superads'
        },
        {
          spend: 5642.51,
          clicks: 2108,
          reach: 137300,
          countAdId: 44,
          campaignName: 'BoFu_ASC_ValueBased_NewMarkets'
        },
        {
          spend: 3867.82,
          clicks: 10214,
          reach: 150448,
          countAdId: 17,
          campaignName: 'AIMusicAlbum'
        },
        {
          spend: 1436.16,
          clicks: 5935,
          reach: 103451,
          countAdId: 6,
          campaignName: 'ToFu_AIMusicAlbum_ASC'
        }
      ]
    };
    const mockInitialData = { result: mockAdBreakdownResultQueryRes.result };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const { result, rerender } = renderHook<IUseVisualizationDataProps, IVisualizationData>(
      (args) => useVisualizationData(args),
      {
        // @ts-expect-error - mock
        initialProps: { ...mockProps, data: mockInitialData }
      }
    );

    // Check if initial data is used
    expect(result.current.data).toEqual(
      mockInitialData.result
        .slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
        .filter((datum) => result.current.loadedBreakdowns)
    );

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be false since needToLoadData is false
      enabled: false,
      refetchInterval: 10000,
      public: false
    });

    // Mock a scenario where breakdown changes
    const difBreakdownModel = {
      ...mockProps.model,
      modelData: {
        ...mockProps.model.modelData,
        config: {
          ...mockProps.model.modelData.config,
          breakdowns: [Breakdown.CAMPAIGN_NAME],
          selectedRows: [
            'BoFu',
            'BoFu_ASC_ValueBased_US|Rest',
            'BoFu_ASC_ValueBased_US|CA',
            'BoFu_ASC_ValueBased_MainCountries',
            'BookCall_CreativeTest_ABO',
            'ToFu_Guide',
            'Superads',
            'BoFu_ASC_ValueBased_NewMarkets',
            'AIMusicAlbum',
            'ToFu_AIMusicAlbum_ASC'
          ]
        },
        visualization: {
          ...mockProps.model.modelData.visualization,
          columns: mockProps.model.modelData.columns.map((c) =>
            c.propertyName === Breakdown.AD_NAME
              ? { ...c, propertyName: Breakdown.CAMPAIGN_NAME }
              : c
          )
        }
      }
    };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData2,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    rerender({ ...mockProps, model: difBreakdownModel });

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData2.result);

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(difBreakdownModel, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should load chart data when initialData is passed & columns are different', () => {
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
        },
        visualization: {
          ...mockProps.model.modelData.visualization,
          columns: mockProps.model.modelData.columns.map((c) =>
            c.propertyName === Breakdown.AD_NAME
              ? { ...c, propertyName: Breakdown.CAMPAIGN_NAME }
              : c
          )
        }
      }
    };

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, data: mockInitialData, model: mockModel })
    );

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData.result);

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should load chart data when initialData is undefined & columns are different', () => {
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
          breakdowns: ['id'],
          selectedRows: ['2']
        },
        visualization: {
          ...mockProps.model.modelData.visualization,
          columns: mockProps.model.modelData.columns.map((c) =>
            c.propertyName === Breakdown.AD_NAME
              ? { ...c, propertyName: Breakdown.CAMPAIGN_NAME }
              : c
          )
        }
      }
    };

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, model: mockModel })
    );

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData.result);

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should load chart data when columns are similar and initialData is undefined', () => {
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const { result } = renderHook(() =>
      useVisualizationData({ ...mockProps, isDataLoading: false })
    );

    // Check if loadedData is used
    expect(result.current.data).toEqual(mockLoadedData.result);

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be false since needToLoadData is false
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should not load chart data when columns are similar while isDataLoading is true', async () => {
    const mockInitialData = { result: mockAdBreakdownResultQueryRes.result };
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const { result, rerender } = renderHook<IUseVisualizationDataProps, IVisualizationData>(
      (args) => useVisualizationData(args),
      {
        initialProps: { ...mockProps, isDataLoading: true }
      }
    );

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be false since needToLoadData is false
      enabled: false,
      refetchInterval: undefined,
      public: false
    });

    // Check if no data is used
    expect(result.current.data).toEqual([]);
    expect(result.current.isLoading).toEqual(true);

    rerender({ ...mockProps, isDataLoading: false, data: mockInitialData });

    // Check if initial data is used
    expect(result.current.isLoading).toEqual(false);
    expect(result.current.data).toEqual(
      mockInitialData.result.slice(0, DEFAULT_SELECTED_ITEMS_COUNT)
    );

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockProps.model, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: false,
      refetchInterval: undefined,
      public: false
    });
  });

  it('should load chart data when columns are different while isDataLoading is true', async () => {
    const mockInitialData = { result: mockAdBreakdownResultQueryRes.result };
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Mock the data returned by the hooks
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const mockModel = {
      ...mockProps.model,
      modelData: {
        ...mockProps.model.modelData,
        visualization: {
          ...mockProps.model.modelData.visualization,
          columns: mockProps.model.modelData.columns.map((c) =>
            c.propertyName === Breakdown.AD_NAME
              ? { ...c, propertyName: Breakdown.CAMPAIGN_NAME }
              : c
          )
        }
      }
    };

    const { result, rerender } = renderHook<IUseVisualizationDataProps, IVisualizationData>(
      (args) => useVisualizationData(args),
      {
        initialProps: { ...mockProps, model: mockModel, isDataLoading: true }
      }
    );

    // Check if loaded data is used
    expect(result.current.data).toEqual(mockLoadedData.result);
    expect(result.current.isLoading).toEqual(false);

    rerender({ ...mockProps, model: mockModel, isDataLoading: false, data: mockInitialData });

    // Check if loaded data is used
    expect(result.current.isLoading).toEqual(false);
    expect(result.current.data).toEqual(mockLoadedData.result);
  });
});
