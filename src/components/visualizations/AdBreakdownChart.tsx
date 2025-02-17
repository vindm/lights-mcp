import React, { memo } from 'react';
import { AdBreakdownVisualizationProps } from '#/src/components/Report/ReportVisualizations';
import { BarChart } from '#/src/components/visualizations/BarChart/BarChart';
import { BarChartStacked } from '#/src/components/visualizations/BarChart/BarChartStacked';
import { GalleryChart } from '#/src/components/visualizations/GalleryChart/GalleryChart';
import { LineChart } from '#/src/components/visualizations/LineChart/LineChart';
import { LineChartStacked } from '#/src/components/visualizations/LineChart/LineChartStacked';
import { useVisualizationFocusedAxesState } from '#/src/hooks/AdBreakdownModel/visualization/useVisualizationFocusedAxesState';
import { ChartType } from '#/src/types/ChartType';

const chartByType: Partial<Record<ChartType, React.FC<any>>> = {
  [ChartType.BAR]: BarChart,
  [ChartType.BAR_STACKED]: BarChartStacked,
  [ChartType.LINE]: LineChart,
  [ChartType.LINE_STACKED]: LineChartStacked,
  [ChartType.GALLERY]: GalleryChart
};

export const AdBreakdownChart: React.FC<AdBreakdownVisualizationProps> = memo(
  React.forwardRef((props, ref) => {
    const modelValue = props.model.modelData;
    const selectedVisualization = modelValue.config?.selectedVisualization;

    const Component = chartByType[selectedVisualization];

    const focusedAxes = useVisualizationFocusedAxesState();

    if (!Component) {
      return null;
    }

    return (
      <Component
        ref={ref}
        {...props}
        focusedXAxisKey={focusedAxes.focusedXAxisKey}
        focusedYAxisKey={focusedAxes.focusedYAxisKey}
        focusedSeriesAxisKey={focusedAxes.focusedSeriesAxisKey}
        setFocusedAxisKey={focusedAxes.setAxisFocusedKey}
      />
    );
  })
);
