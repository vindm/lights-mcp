import {
  getVisualizationAxisColumns,
  groupVisualizationColumnKeysByFormat
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig, AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export type AxisSettingsModelValue = AxisConfig;

export const buildVisualizationAxisKeys = (props: {
  axis: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const { axis, columns, modelFieldsMap } = props;

  const axisColumns = getVisualizationAxisColumns(columns, axis);

  const groupedAxis = groupVisualizationColumnKeysByFormat({
    keys: axisColumns.map((column) => column.propertyName),
    modelFieldsMap
  });

  const groupedAxisKeys = Object.values(groupedAxis);

  console.log('columns', {
    groupedAxis,
    groupedAxisKeys
  });

  return groupedAxisKeys;
};

const filterKeys = (keys?: string[], modelFieldsMap?: ModelFieldsMap) => {
  const filtered = keys?.filter((key) => !modelFieldsMap || modelFieldsMap?.has(key));

  return filtered?.length ? filtered : null;
};

const initYConfig = (
  visualizationType: ChartType,
  config: AxisConfig | undefined,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap,
  includeThumbnail?: boolean
) => {
  const visualizationDeclaration = visualizationConfigs[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.Y,
    columns,
    modelFieldsMap
  });

  const axisConfig = config?.[AxisAssignment.Y];
  const finalConfig = visualizationDeclaration?.axes[AxisAssignment.Y].sides.reduce(
    (acc, axisGroup) => {
      return {
        ...acc,
        [axisGroup]: {
          keys:
            filterKeys(axisConfig?.[axisGroup]?.keys, modelFieldsMap) ??
            (groupedKeys[axisGroup] || []),
          scale: axisConfig?.[axisGroup]?.scale ?? AxisScaleType.LINEAR,
          guidelines: axisConfig?.[axisGroup]?.guidelines ?? true
        }
      };
    },
    {}
  );

  console.log(
    'columns',
    visualizationDeclaration?.axes[AxisAssignment.Y].sides,
    groupedKeys,
    finalConfig
  );

  return finalConfig;
};

const initXConfig = (
  visualizationType: ChartType,
  config: AxisConfig | undefined,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap: ModelFieldsMap | undefined,
  includeThumbnail?: boolean,
  breakdown: Breakdown | undefined
) => {
  const visualizationDeclaration = visualizationConfigs[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.X,
    columns,
    modelFieldsMap
  });

  const axisConfig = config?.[AxisAssignment.X];
  const finalConfig = visualizationDeclaration?.axes[AxisAssignment.X].sides.reduce(
    (acc, axisGroup) => ({
      ...acc,
      [axisGroup]: {
        keys:
          filterKeys(axisConfig?.[axisGroup]?.keys, modelFieldsMap) ??
          (groupedKeys[axisGroup] || []),
        // visualizationType === ChartType.LINE
        //   ? [breakdown, 'dateStart']
        //   : axisConfig?.[axisGroup]?.keys ?? (groupedKeys[axisGroup] || []),
        scale: axisConfig?.[axisGroup]?.scale ?? AxisScaleType.LINEAR,
        guidelines: axisConfig?.[axisGroup]?.guidelines ?? true,
        thumbnails: axisConfig?.[axisGroup]?.thumbnails ?? includeThumbnail
      }
    }),
    {}
  );

  return finalConfig;
};

const initSeriesConfig = (
  visualizationType: ChartType,
  config: AxisConfig | undefined,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap: ModelFieldsMap | undefined,
  includeThumbnail?: boolean
) => {
  const visualizationDeclaration = visualizationConfigs[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.SERIES,
    columns,
    modelFieldsMap
  });

  const axisConfig = config?.[AxisAssignment.SERIES];

  const finalConfig = visualizationDeclaration?.axes[AxisAssignment.SERIES].sides.reduce(
    (acc, axisGroup) => ({
      ...acc,
      [axisGroup]: {
        keys:
          filterKeys(axisConfig?.[axisGroup]?.keys, modelFieldsMap) ??
          (groupedKeys[axisGroup] || []),
        scale: axisConfig?.[axisGroup]?.scale ?? AxisScaleType.LINEAR,
        guidelines: axisConfig?.[axisGroup]?.guidelines ?? false,
        thumbnails: axisConfig?.[axisGroup]?.thumbnails ?? includeThumbnail
      }
    }),
    {}
  );

  return finalConfig;
};

export const initVisualizationConfig = (props: {
  config?: AxisConfig;
  columns: AdBreakdownSpecsColumn[];
  includeThumbnail?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
  breakdown: Breakdown | undefined;
}): AxisSettingsModelValue => {
  const { config, columns, includeThumbnail, modelFieldsMap, visualizationType, breakdown } = props;

  return {
    [AxisAssignment.Y]: initYConfig(
      visualizationType,
      config,
      columns,
      modelFieldsMap,
      includeThumbnail
    ),
    [AxisAssignment.X]: initXConfig(
      visualizationType,
      config,
      columns,
      modelFieldsMap,
      includeThumbnail,
      breakdown
    ),
    [AxisAssignment.SERIES]: initSeriesConfig(
      visualizationType,
      config,
      columns,
      modelFieldsMap,
      includeThumbnail
    )
  };
};
