import { buildVisualizationConfig } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { AxisConfig } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const updateVisualizationConfig = (
  modelData: AdBreakdownSpecs,
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment,
  viz: ChartType,
  modelFieldsMap?: ModelFieldsMap
) => {
  const prevVisualizationConfig = modelData.visualization.config as AxisConfig;

  const nextConfig = buildVisualizationConfig({
    axis,
    axisConfig: prevVisualizationConfig?.[axis],
    columns,
    modelFieldsMap,
    visualizationType: viz
  });

  const nextVisualizationConfig = {
    ...prevVisualizationConfig,
    [axis]: nextConfig
  };

  return nextVisualizationConfig;
};
