import React, { memo, useCallback } from 'react';
import { VisualizationFocusedSource } from '#/packages/model/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { ChartType } from '#/packages/model/types/ChartType';
import { AdBreakdownVisualizationProps } from '#/src/components/Report/ReportVisualizations';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { BarChartStacked } from '#/src/components/visualizations/BarChart/BarChartStacked';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { LineChartStacked } from '#/src/components/visualizations/LineChart/LineChartStacked';
import { TableChart } from './AdBreakdownTable/TableChart';

const chartByType: Partial<Record<ChartType, React.FC<any>>> = {
  [ChartType.BAR]: BarChart,
  [ChartType.BAR_STACKED]: BarChartStacked,
  [ChartType.LINE]: LineChart,
  [ChartType.LINE_STACKED]: LineChartStacked,
  [ChartType.GALLERY]: GalleryChart,
  [ChartType.TABLE]: TableChart
};

export const AdBreakdownChart: React.FC<AdBreakdownVisualizationProps> = memo(
  React.forwardRef((props, ref) => {
    const { focusedAxes = {}, ...rest } = props;

    const modelValue = props.model.modelData;
    const selectedVisualization = modelValue.config?.selectedVisualization;

    const Component = chartByType[selectedVisualization];

    const setFocusedAxisKeyFromChart = useCallback(
      (axis, key) =>
        focusedAxes?.setAxisFocusedKey?.(axis, key, {
          source: VisualizationFocusedSource.CHART
        }),
      [focusedAxes?.setAxisFocusedKey]
    );

    if (!Component) {
      return null;
    }

    return (
      <Component
        ref={ref}
        {...rest}
        focusedExternally={focusedAxes.focusedAxisSource !== VisualizationFocusedSource.CHART}
        focusedXAxisKey={focusedAxes.focusedXAxisKey}
        focusedYAxisKey={focusedAxes.focusedYAxisKey}
        focusedSeriesAxisKey={focusedAxes.focusedSeriesAxisKey}
        setFocusedAxisKey={setFocusedAxisKeyFromChart}
      />
    );
  })
);
