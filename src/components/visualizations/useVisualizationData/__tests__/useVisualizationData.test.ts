import { useModelFieldsByAdsAccountIds } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { useWorkspaceAdsAccount } from '#/packages/workspace/hooks/useWorkspaceAdsAccount';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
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
jest.mock('../../../../queries/useAdBreakdownResultQuery/useAdBreakdownResultQuery', () => ({
  useAdBreakdownResultQuery: jest.fn()
}));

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
        breakdown: expect.any(String),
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
        dataSyncPercentage: expect.any(Number),
        isDataSyncCompleted: expect.any(Boolean),
        settingsModel: expect.any(Object)
      })
    );
  });

  it('should reuse table data when initialData is passed & needToLoadData is false', () => {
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
      mockInitialData.result.filter((datum) =>
        result.current.loadedBreakdown
          ? // @ts-expect-error - type mismatch but its mocked
            result.current.selectedRows?.includes(datum[result.current.loadedBreakdown])
          : false
      )
    );

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be false since needToLoadData is false
      enabled: false,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should load chart data when there is change in breakdown', () => {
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
          campaignName: 'SuperAds'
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

    // Check if loadedData is used
    expect(result.current.data).toEqual(
      mockInitialData.result.filter((datum) =>
        result.current.loadedBreakdown
          ? // @ts-expect-error - mock
            result.current.selectedRows?.includes(datum[result.current.loadedBreakdown])
          : false
      )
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
          breakdown: Breakdown.CAMPAIGN_NAME,
          selectedRows: [
            'BoFu',
            'BoFu_ASC_ValueBased_US|Rest',
            'BoFu_ASC_ValueBased_US|CA',
            'BoFu_ASC_ValueBased_MainCountries',
            'BookCall_CreativeTest_ABO',
            'ToFu_Guide',
            'SuperAds',
            'BoFu_ASC_ValueBased_NewMarkets',
            'AIMusicAlbum',
            'ToFu_AIMusicAlbum_ASC'
          ]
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

  it('should load chart data when there is change in filters', () => {
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };
    const mockLoadedData2 = {
      result: [
        {
          spend: 1482.18,
          clicks: 210,
          reach: 27719,
          countAdId: 1,
          campaignName: 'BoFu'
        },
        {
          spend: 50.09,
          clicks: 4,
          reach: 345,
          countAdId: 1,
          campaignName: 'BoFu_ASC_ValueBased_US|Rest'
        },
        {
          spend: 36.73,
          clicks: 4,
          reach: 366,
          countAdId: 1,
          campaignName: 'BoFu_ASC_ValueBased_US|CA'
        },
        {
          spend: 30.47,
          clicks: 1,
          reach: 511,
          countAdId: 1,
          campaignName: 'BoFu_ASC_ValueBased_MainCountries'
        },
        {
          spend: 15.86,
          clicks: 3,
          reach: 328,
          countAdId: 1,
          campaignName: 'BoFu_ASC_ValueBased_NewMarkets'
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

    // Check if loadedData is used
    expect(result.current.data).toEqual(
      mockInitialData.result.filter((datum) =>
        result.current.loadedBreakdown
          ? // @ts-expect-error - mock
            result.current.selectedRows?.includes(datum[result.current.loadedBreakdown])
          : false
      )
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
          breakdown: Breakdown.CAMPAIGN_NAME,
          filters: [
            {
              operator: 'AND',
              conditions: [
                {
                  propertyName: 'adName',
                  operator: 'EQUALS',
                  value: 'BurnOut'
                }
              ]
            }
          ],
          selectedRows: [
            'BoFu',
            'BoFu_ASC_ValueBased_US|Rest',
            'BoFu_ASC_ValueBased_US|CA',
            'BoFu_ASC_ValueBased_MainCountries',
            'BookCall_CreativeTest_ABO',
            'ToFu_Guide',
            'SuperAds',
            'BoFu_ASC_ValueBased_NewMarkets',
            'AIMusicAlbum',
            'ToFu_AIMusicAlbum_ASC'
          ]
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

  it('should load chart data when initialData is passed & needToLoadData is true', () => {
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

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });

  it('should set data to loadedData when initialData is undefined & needToLoadData is true', () => {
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

    expect(mockUseAdBreakdownResultQuery).toHaveBeenCalledWith(mockModel, ChartType.BAR, {
      // This should be true since needToLoadData is true
      enabled: true,
      refetchInterval: 10000,
      public: false
    });
  });
});
