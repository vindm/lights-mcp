import { useModelFields } from '#/src/hooks/useModelFields';
import { useWorkspaceAdsAccount } from '#/src/hooks/useWorkspaceAdsAccount';
import { useAdBreakdownResultQuery } from '#/src/queries/useAdBreakdownResultQuery';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { IUseVisualizationDataProps, useVisualizationData } from '../useVisualizationData';

jest.mock('../../../hooks/useWorkspaceAdsAccount');
jest.mock('../../../hooks/useModelFields');
jest.mock('../../../queries/useAdBreakdownResultQuery');
// jest.mock('../../../hooks/AdBreakdownModel/useChartSettingsModel');

const mockUseWorkspaceAdsAccount = useWorkspaceAdsAccount as jest.Mock;
const mockUseModelFields = useModelFields as jest.Mock;
const mockUseAdBreakdownResultQuery = useAdBreakdownResultQuery as jest.Mock;
// const mockUseChartSettingsModel = useChartSettingsModel as jest.Mock;

describe('useVisualizationData - seriesAxisColumns', () => {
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
    // mockUseChartSettingsModel.mockReturnValue({});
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
});
