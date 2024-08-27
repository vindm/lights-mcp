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

  // TODO: To fix
  it('should set data to initialData when initialData is passed & canUseTableData is true', () => {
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

    // Check if data is equal to initialData
    expect(result.current.data).toEqual(mockInitialData.result);
  });

  // TODO: To fix
  it('should set data to loadedData when initialData is passed & canUseTableData is false', () => {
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
          selectedRows: [
            'MadeForXMarble_Static_BoFu_Illustration_Serious_AIC_FCreativeLeader',
            'SpeakersDate',
            'NewAds_Free',
            'UGC_Kyle'
          ]
        }
      }
    };

    const { result } = renderHook(() =>
      // @ts-expect-error - mock
      useVisualizationData({ ...mockProps, data: mockInitialData, model: mockModel })
    );

    // Check if data is equal to loadedData
    expect(result.current.data).toEqual(mockLoadedData.result);
  });

  // TODO: To fix
  it('should set data to loadedData when initialData is undefined & canUseTableData is false', () => {
    const mockLoadedData = { result: [{ id: '2', name: 'Loaded Test' }] };

    // Make canUseTableData return false
    mockUseAdBreakdownResultQuery.mockReturnValue({
      data: mockLoadedData,
      isLoading: false,
      isError: false,
      isWaiting: false
    });

    const { result } = renderHook(() => useVisualizationData({ ...mockProps, data: undefined }));

    // Check if data is equal to loadedData
    expect(result.current.data).toEqual(mockLoadedData.result);
  });
});
