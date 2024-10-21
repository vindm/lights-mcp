import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { buildVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/config/buildVisualizationConfig';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export type AxisSettingsModelValue = AxisConfig;

export const initVisualizationConfig = (props: {
  config?: AxisConfig;
  columns: AdBreakdownSpecsColumn[];
  includeThumbnail?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
  breakdown: Breakdown | undefined | null;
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
    [AxisAssignment.Y]: yConfig,
    [AxisAssignment.X]: xConfig,
    [AxisAssignment.SERIES]: seriesConfig
  };
};
