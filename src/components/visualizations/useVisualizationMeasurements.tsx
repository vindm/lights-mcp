import { useCallback, useMemo } from 'react';
import { scaleOrdinal } from '@visx/scale';
import { LINE_METRICS_LIMIT } from '#/src/components/visualizations/LineChart/uitls';
import { BAR_METRICS_LIMIT } from '#/src/components/visualizations/BarChart/utils';
import { GALLERY_METRICS_LIMIT } from '#/src/components/visualizations/GalleryChart/utils';
import { ChartType } from '#/src/types/ChartType';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';

const LimitByChartType: Record<ChartType, number> = {
  [ChartType.LINE]: LINE_METRICS_LIMIT,
  [ChartType.BAR]: BAR_METRICS_LIMIT,
  [ChartType.GALLERY]: GALLERY_METRICS_LIMIT,
  [ChartType.TABLE]: Infinity
};

export const useVisualizationMeasurements = (props: {
  model: AdBreakdownModel;
  selectedChartType: ChartType;
}) => {
  const { model, selectedChartType } = props;

  const visualizedMeasurements = model.modelData.vizMeasurements?.[selectedChartType] || [];
  const visualizedMeasurementsLimit = LimitByChartType[selectedChartType] || Infinity;

  const visualizedMeasurementsColorScale = useMemo(
    () =>
      scaleOrdinal<string, string>({
        domain: visualizedMeasurements,
        range:
          selectedChartType === ChartType.LINE
            ? ['primary-5']
            : Array(8)
                .fill('')
                .map((_, i) => `accent-${i + 1}`)
      }),
    [selectedChartType, visualizedMeasurements]
  );

  const handleVisualizedMetricsChanged = useCallback(
    (metrics: string[]) => {
      const extraForTables = metrics.filter(
        (metric: string) => !model.modelData.vizMeasurements[ChartType.TABLE].includes(metric)
      );

      const vizMeasurements: Record<string, string[]> = {
        [selectedChartType]: metrics
      };

      if (extraForTables.length) {
        vizMeasurements[ChartType.TABLE] = [
          ...model.modelData.vizMeasurements[ChartType.TABLE],
          ...extraForTables
        ];
      }

      model.setMultipleVizMeasurements(vizMeasurements);
    },
    [selectedChartType, model]
  );

  return {
    visualizedMeasurements,
    visualizedMeasurementsLimit,
    visualizedMeasurementsColorScale,
    handleVisualizedMetricsChanged
  };
};
