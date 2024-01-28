import { useCallback, useMemo } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { NOT_MEASURABLE_MODEL_FIELDS } from '#/src/constants/modelFields';

const LimitByChartType: Record<ChartType, number> = {
  [ChartType.LINE]: LINE_METRICS_LIMIT,
  [ChartType.BAR]: BAR_METRICS_LIMIT,
  [ChartType.GALLERY]: GALLERY_METRICS_LIMIT,
  [ChartType.TABLE]: Infinity
};

export const useVisualizationMeasurements = (props: { model: AdBreakdownModel }) => {
  const { model } = props;

  const selectedVisualization = model.modelData.config?.selectedVisualization;

  const visualizedMeasurements = useMemo(
    () =>
      ((model.modelData.visualizations?.[selectedVisualization] || {}).columns || [])
        .filter((column) => !NOT_MEASURABLE_MODEL_FIELDS.includes(column.propertyName))
        .map((column) => column.propertyName),
    [model.modelData.visualizations?.[selectedVisualization]]
  );

  const visualizedMeasurementsLimit = LimitByChartType[selectedVisualization] || Infinity;

  const visualizedMeasurementsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: visualizedMeasurements,
        range:
          selectedVisualization === ChartType.LINE
            ? ['primary-5']
            : Array(8)
                .fill('')
                .map((_, i) => `accent-${i + 1}`)
      }),
    [selectedVisualization, visualizedMeasurements]
  );

  const handleVisualizedMetricsChanged = useCallback(
    (metrics: string[]) => {
      const extraForTables = metrics.filter(
        (metric: string) =>
          !model.modelData.columns.some((column) => column.propertyName === metric)
      );

      if (extraForTables.length) {
        model.setColumns([
          ...model.modelData.columns,
          ...extraForTables.map((propertyName) => ({ propertyName }))
        ]);
      }

      model.setVizMeasurements(selectedVisualization, metrics);
    },
    [selectedVisualization, model]
  );

  return {
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    handleVisualizedMetricsChanged
  };
};
