import { buildVisualizationConfig } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { AxisConfig } from '#/packages/model/types/AdBreakdownChartSettingsModel';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export type AxisSettingsModelValue = AxisConfig;

export const initVisualizationConfig = (props: {
  config?: AxisConfig;
  columns: AdBreakdownSpecsColumn[];
  includeThumbnail?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
}): AxisSettingsModelValue => {
  const { config, columns, modelFieldsMap, visualizationType } = props;

  const xConfig = buildVisualizationConfig<AxisConfig[AxisAssignment.X]>({
    visualizationType,
    axis: AxisAssignment.X,
    axisConfig: config?.[AxisAssignment.X] || {},
    columns,
    modelFieldsMap
  });

  const yConfig = buildVisualizationConfig<AxisConfig[AxisAssignment.Y]>({
    axis: AxisAssignment.Y,
    axisConfig: config?.[AxisAssignment.Y] || {},
    columns,
    modelFieldsMap,
    visualizationType
  });

  const seriesConfig = buildVisualizationConfig<AxisConfig[AxisAssignment.SERIES]>({
    visualizationType,
    axis: AxisAssignment.SERIES,
    axisConfig: config?.[AxisAssignment.SERIES] || {},
    columns,
    modelFieldsMap
  });

  return {
    [AxisAssignment.X]: xConfig,
    [AxisAssignment.Y]: yConfig,
    [AxisAssignment.SERIES]: seriesConfig
  };
};
