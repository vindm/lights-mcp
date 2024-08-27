import { render, screen } from '@testing-library/react';
import React from 'react';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { mock } from '#/src/utils/test-utils/mocks/mockFactory';
import { withMockedProviders } from '#/src/utils/test-utils/withMockedProviders';
import { useBarGroups } from '../../visualizations/BarChart/series/useBarGroups';
import { useTableData } from '../../visualizations/useTableData';
import { useVisualizationData } from '../../visualizations/useVisualizationData';
import { ReportVisualizations, ReportVisualizationsProps } from '../ReportVisualizations';

jest.mock('../../visualizations/useTableData');
jest.mock('../../visualizations/useVisualizationData');
jest.mock('../../visualizations/BarChart/series/useBarGroups.tsx');

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(),
      removeListener: jest.fn(),
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn()
    }))
  });
});

describe('ReportVisualizations', () => {
  const mockUseTableData = useTableData as jest.Mock;
  const mockUseVisualizationData = useVisualizationData as jest.Mock;
  const mockUseBarGroups = useBarGroups as jest.Mock;

  const TestComponent = (props: Partial<ReportVisualizationsProps>) => {
    const { id, model, loading, disabled, width, height, countAdId, ...rest } = props;

    return withMockedProviders(
      <ReportVisualizations
        id={id || 'test-id'}
        model={model || (mock.adBreakdownModel(true) as AdBreakdownModel)}
        loading={loading ? loading : false}
        disabled={disabled ? disabled : false}
        width={width || 800}
        height={height || 600}
        countAdId={countAdId || 1}
        openData={jest.fn()}
        openMedia={jest.fn()}
        {...rest}
      />
    );
  };

  beforeEach(() => {
    mockUseTableData.mockReturnValue(mock.useTableData());
    mockUseVisualizationData.mockReturnValue(mock.visualizationData());
    mockUseBarGroups.mockReturnValue(mock.useBarGroupsData());
  });

  beforeAll(() => {
    // getBBox is not a function error.
    // https://stackoverflow.com/questions/67209367/typeerror-r-node-getbbox-is-not-a-function-code-err-unhandled-rejection
    Object.defineProperty(global.SVGElement.prototype, 'getBBox', {
      writable: true,
      value: jest.fn().mockReturnValue({
        x: 0,
        y: 0
      })
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('renders with all props', () => {
    render(<TestComponent />);
    expect(screen.getByTestId('chart')).toBeInTheDocument();
    expect(screen.getByTestId('ad-breakdown-table')).toBeInTheDocument();
  });

  test('does not render charts when loading is set to true', () => {
    render(<TestComponent loading={true} />);
    expect(screen.queryByTestId('chart')).not.toBeInTheDocument();
    expect(screen.getByTestId('ad-breakdown-table')).toBeInTheDocument();
  });

  test('renders correct visualization component based on ChartType', () => {
    const chartTypes: Partial<Record<ChartType, string>> = {
      [ChartType.BAR]: 'chart-bar-chart',
      [ChartType.BAR_STACKED]: 'chart-stacked-bar-chart',
      [ChartType.LINE]: 'chart-line-chart',
      [ChartType.LINE_STACKED]: 'chart-stacked-line-chart',
      [ChartType.GALLERY]: 'chart-gallery-chart'
    };

    Object.keys(chartTypes).forEach((type) => {
      const modelWithType = {
        ...(mock.adBreakdownModel(true) as AdBreakdownModel),
        modelData: {
          ...(mock.adBreakdownModel(true) as AdBreakdownModel).modelData,
          config: {
            ...(mock.adBreakdownModel(true) as AdBreakdownModel).modelData.config,
            selectedVisualization: type as ChartType
          }
        }
      };

      render(<TestComponent model={modelWithType} />);
      expect(screen.getByTestId((chartTypes as unknown as any)[type])).toBeInTheDocument();
    });
  });
});
