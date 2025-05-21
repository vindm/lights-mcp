import { act } from 'react';
import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { useChartSettingsModel } from '../useChartSettingsModel';

describe('useChartSettingsModel', () => {
  const mockSetVisualizationConfig = jest.fn();
  // @ts-expect-error - we don't need to provide all properties
  const mockModelFieldsMap: ModelFieldsMap = new Map([
    ['revenue', { name: 'Revenue', renderFormat: 'USD' }],
    ['clicks', { name: 'Clicks', renderFormat: 'NUMBER' }],
    ['ctr', { name: 'CTR', renderFormat: 'PERCENTAGE' }]
  ]);

  const mockProps = {
    selectedVisualization: ChartType.BAR,
    visualization: {
      config: {},
      columns: [
        { propertyName: 'revenue', axisAssignment: AxisAssignment.Y },
        { propertyName: 'clicks', axisAssignment: AxisAssignment.Y },
        { propertyName: 'ctr', axisAssignment: AxisAssignment.X }
      ]
    },
    modelFieldsMap: mockModelFieldsMap,
    setVisualizationConfig: mockSetVisualizationConfig
  };

  it('should initialize correctly with given props', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));

    expect(result.current).toBeDefined();
  });

  it('should compute memoized values correctly', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));

    expect(result.current.axesSettings[AxisAssignment.Y].columns).toHaveLength(2);
    expect(result.current.axesSettings[AxisAssignment.Y].keyOptions).toHaveLength(2);
    expect(result.current.axesSettings[AxisAssignment.X].columns).toHaveLength(1);
    expect(result.current.axesSettings[AxisAssignment.X].keyOptions).toHaveLength(1);
    expect(result.current.axesSettings[AxisAssignment.SERIES].columns).toHaveLength(0);
    expect(result.current.axesSettings[AxisAssignment.SERIES].keyOptions).toHaveLength(0);
  });

  it('should handle visualization config change correctly', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));
    act(() => {
      // @ts-expect-error - mock
      result.current.handleVisualizationConfigChange({ someConfig: 'newValue' });
    });
    expect(mockSetVisualizationConfig).toHaveBeenCalledWith(
      expect.objectContaining({ someConfig: 'newValue' })
    );
  });

  it('should handle axis group config keys change correctly', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));
    act(() => {
      result.current.handleAxisSettingsChange(AxisAssignment.Y, 0, {
        keys: ['revenue']
      });
    });
    expect(mockSetVisualizationConfig).toHaveBeenCalled();
  });

  it('should handle axis group config change correctly', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));
    act(() => {
      result.current.handleAxisSettingsChange(AxisAssignment.Y, 0, {
        guidelines: true
      });
    });
    expect(mockSetVisualizationConfig).toHaveBeenCalled();
  });

  it('should return the correct structure and values', () => {
    // @ts-expect-error - mock
    const { result } = renderHook(() => useChartSettingsModel(mockProps));

    expect(result.current).toEqual(
      expect.objectContaining({
        modelValue: expect.any(Object),
        axesSettings: expect.any(Object),
        config: expect.any(Object),
        handleAxisSettingsChange: expect.any(Function),
        handleVisualizationConfigChange: expect.any(Function)
      })
    );
  });
});
