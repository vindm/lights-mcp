import {
  getVisualizationAxisColumns,
  groupVisualizationColumnKeysByFormat,
  visualizationDeclarations
} from '#/src/hooks/AdBreakdownModel/utils/axisColumns';
import { AxisConfig, AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import { AdBreakdownSpecsColumn, AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import type { ModelField } from '#/src/types/ModelField';

export type AxisSettingsModelValue = AxisConfig;

export const buildVisualizationAxisKeys = (props: {
  axis: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  modelFields?: ModelField[];
}) => {
  const { axis, columns, modelFields } = props;

  const axisColumns = getVisualizationAxisColumns(columns, axis);

  const groupedAxis = groupVisualizationColumnKeysByFormat({
    keys: axisColumns.map((column) => column.propertyName),
    modelFields
  });

  const groupedAxisKeys = Object.values(groupedAxis);

  return groupedAxisKeys;
};

const initYConfig = (
  visualizationType: ChartType,
  config: AxisConfig | undefined,
  columns: AdBreakdownSpecsColumn[],
  modelFields: ModelField[] | undefined,
  includeThumbnail?: boolean
) => {
  const visualizationDeclaration = visualizationDeclarations[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.Y,
    columns,
    modelFields
  });

  const axisConfig = config?.[AxisAssignment.Y];
  const finalConfig = visualizationDeclaration.axes[AxisAssignment.Y].reduce(
    (acc, axisGroup) => ({
      ...acc,
      [axisGroup]: {
        keys: axisConfig?.[axisGroup]?.keys ?? (groupedKeys[axisGroup] || []),
        scale: axisConfig?.[axisGroup]?.scale ?? AxisScaleType.LINEAR,
        guidelines: axisConfig?.[axisGroup]?.guidelines ?? true
      }
    }),
    {}
  );

  return finalConfig;
};

const initXConfig = (
  visualizationType: ChartType,
  config: AxisConfig | undefined,
  columns: AdBreakdownSpecsColumn[],
  modelFields: ModelField[] | undefined,
  includeThumbnail?: boolean,
  breakdown
) => {
  const visualizationDeclaration = visualizationDeclarations[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.X,
    columns,
    modelFields
  });

  const axisConfig = config?.[AxisAssignment.X];
  const finalConfig = visualizationDeclaration.axes[AxisAssignment.X].reduce(
    (acc, axisGroup) => ({
      ...acc,
      [axisGroup]: {
        keys:
          visualizationType === ChartType.LINE
            ? [breakdown, 'dateStart']
            : axisConfig?.[axisGroup]?.keys ?? (groupedKeys[axisGroup] || []),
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
  modelFields: ModelField[] | undefined,
  includeThumbnail?: boolean
) => {
  const visualizationDeclaration = visualizationDeclarations[visualizationType];
  const groupedKeys = buildVisualizationAxisKeys({
    axis: AxisAssignment.SERIES,
    columns,
    modelFields
  });

  const axisConfig = config?.[AxisAssignment.SERIES];

  const finalConfig = visualizationDeclaration.axes[AxisAssignment.SERIES].reduce(
    (acc, axisGroup) => ({
      ...acc,
      [axisGroup]: {
        keys: axisConfig?.[axisGroup]?.keys ?? (groupedKeys[axisGroup] || []),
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
  modelFields?: ModelField[];
  visualizationType: ChartType;
  breakdown;
}): AxisSettingsModelValue => {
  const { config, columns, includeThumbnail, modelFields, visualizationType, breakdown } = props;

  return {
    [AxisAssignment.Y]: initYConfig(
      visualizationType,
      config,
      columns,
      modelFields,
      includeThumbnail
    ),
    [AxisAssignment.X]: initXConfig(
      visualizationType,
      config,
      columns,
      modelFields,
      includeThumbnail,
      breakdown
    ),
    [AxisAssignment.SERIES]: initSeriesConfig(
      visualizationType,
      config,
      columns,
      modelFields,
      includeThumbnail
    )
  };
};
