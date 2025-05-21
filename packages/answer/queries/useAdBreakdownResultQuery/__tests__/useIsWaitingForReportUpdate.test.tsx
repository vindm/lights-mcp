import isEqual from 'lodash.isequal';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { renderHook } from '#/src/utils/test-utils/renderHook';
import { useIsWaitingForReportUpdate } from '../useIsWaitingForReportUpdate';

jest.mock('lodash.isequal', () => jest.fn());

const mockIsEqual = isEqual as jest.Mock;

describe('useIsWaitingForReportUpdate', () => {
  const mockOnFiltersChange = jest.fn();

  const defaultProps = {
    report: {
      updatedAt: 123,
      specs: {
        config: {
          filters: [{ id: 1 }]
        }
      }
    },
    modelData: {
      config: {
        filters: [{ id: 2 }],
        breakdowns: [Breakdown.AD_ID]
      }
    },
    enabled: true,
    isPublic: false,
    onFiltersChange: mockOnFiltersChange
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return isWaitingForReportUpdate as true when conditions are met', () => {
    mockIsEqual.mockReturnValue(false);

    const { result } = renderHook(() => useIsWaitingForReportUpdate(defaultProps));

    expect(result.current.isWaitingForReportUpdate).toBe(true);
  });

  it('should return isWaitingForReportUpdate as false when conditions are not met', () => {
    mockIsEqual.mockReturnValue(true);

    const { result } = renderHook(() => useIsWaitingForReportUpdate(defaultProps));

    expect(result.current.isWaitingForReportUpdate).toBe(false);
  });

  it('should return needToWaitForReportUpdate as true when no dynamicFilters', () => {
    const { result } = renderHook(() => useIsWaitingForReportUpdate(defaultProps));

    expect(result.current.needToWaitForReportUpdate).toBe(true);
  });

  it('should return needToWaitForReportUpdate as false when dynamicFilters is set', () => {
    const { result } = renderHook(() =>
      useIsWaitingForReportUpdate({
        ...defaultProps,
        modelData: {
          ...defaultProps.modelData,
          config: {
            ...defaultProps.modelData.config,
            dynamicFilters: []
          }
        }
      })
    );

    expect(result.current.needToWaitForReportUpdate).toBe(false);
  });

  it('should call onFiltersChange when filters change', () => {
    mockIsEqual.mockReturnValue(false);

    const { rerender } = renderHook((props) => useIsWaitingForReportUpdate(props), {
      initialProps: defaultProps
    });

    rerender({
      ...defaultProps,
      report: {
        ...defaultProps.report,
        specs: {
          config: {
            filters: [{ id: 3 }]
          }
        }
      }
    });

    expect(mockOnFiltersChange).toHaveBeenCalledWith([{ id: 1 }]);
  });
});
