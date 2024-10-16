import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { buildVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
