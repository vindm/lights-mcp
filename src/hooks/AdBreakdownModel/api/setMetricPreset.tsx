import { MetricPreset } from '#/packages/metrics-presets/types';
import { initColumns } from '#/packages/model/hooks/AdBreakdownModel/columns/initColumns';
import { createColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { setVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/setVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AdBreakdownSpecsSort,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const setMetricPreset = (
  metricPreset: Pick<MetricPreset, 'id' | 'metrics'> | null,
  modelData: AdBreakdownSpecs,
  value: {
    axisColumns: (AdBreakdownSpecsColumn | string)[];
    axis: AxisAssignment;
  },
  context: {
    modelFieldsMap?: ModelFieldsMap;
    visualizationType?: ChartType;
  }
) => {
  // gotta update modelData.columns, modelData.config.metricPreset, modelData.config.sort & modelData.visualization.columns
  const updatedModelDataWithVisualization = setVisualizationColumns(modelData, value, context);
  const nextColumns = metricPreset?.metrics.map((metric) => createColumn(metric));

  const nextModelData = {
    ...updatedModelDataWithVisualization,
    config: {
      ...updatedModelDataWithVisualization.config,
      metricPreset: metricPreset?.id,
      metricPresetMetrics: metricPreset?.metrics
    },
    columns: nextColumns
  } as AdBreakdownSpecs;

  initColumns(nextModelData, {
    modelFieldsMap: context.modelFieldsMap
  });

  nextModelData.config.sort = [
    { propertyName: metricPreset?.metrics[0], direction: 'DESC' }
  ] as AdBreakdownSpecsSort[];

  return nextModelData;
};
