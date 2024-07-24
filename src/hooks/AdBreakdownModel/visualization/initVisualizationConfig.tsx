import {
  getVisualizationAxisColumns,
  groupVisualizationColumnKeysByFormat
} from '#/src/hooks/AdBreakdownModel/visualization/axisColumns';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig, AxisScaleType } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecsColumn,
  AxisAssignment,
  AxisAssignmentGroup
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';

export type AxisSettingsModelValue = AxisConfig;

export const buildVisualizationAxisGroups = (props: {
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

  return groupedAxis;
};

const getKeys = (
  keys?: string[],
  modelFieldsMap?: ModelFieldsMap,
  usedKeys: null | string[] = [],
  defaultValue?: string[]
): string[] => {
  const filtered = keys?.filter((key) => !modelFieldsMap || modelFieldsMap?.has(key));
  const finalKeys = filtered?.length ? filtered : defaultValue;

  return finalKeys?.filter((key) => !usedKeys?.includes(key)) || [];
};

export const buildAxisConfig = <T extends AxisConfig[AxisAssignment]>(props: {
  axis?: AxisAssignment;
  columns: AdBreakdownSpecsColumn[];
  axisConfig: T;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
}): T => {
  const { visualizationType, axis = AxisAssignment.Y, axisConfig, columns, modelFieldsMap } = props;

  if (!modelFieldsMap) {
    return axisConfig;
  }

  const axes = Object.values(axisConfig);

  const min = visualizationConfigs[visualizationType]?.axes[axis].min;
  const sides = visualizationConfigs[visualizationType]?.axes[axis].sides;
  const sidesCount = sides?.length || 0;

  const selectedAxes = axes.slice(0, sidesCount).map((group) => ({
    ...group,
    keys:
      group.keys?.filter((key) =>
        columns.some((c) => c.propertyName === key && c.axisAssignment === axis)
      ) || []
  }));

  const notSelectedAxes = buildVisualizationAxisGroups({
    axis,
    modelFieldsMap,
    columns: columns.filter(
      (c) =>
        c.axisAssignment === axis &&
        selectedAxes.every((group) => !(group.keys || []).includes(c.propertyName))
    )
  }).map(
    (group) =>
      ({
        keys: group.keys
      }) as Partial<T[AxisAssignmentGroup]>
  );

  const groupedKeys: Partial<T[AxisAssignmentGroup]>[] = [...selectedAxes, ...notSelectedAxes];

  let index = 0;
  const nextAxesConfig = groupedKeys.reduce<T>(
    (acc, axisGroup, i) => {
      const usedKeys: string[] =
        i > 0
          ? groupedKeys
              ?.slice(0, i)
              .map<string[]>((g) => g.keys || [])
              .flat()
              .filter(Boolean)
          : [];

      const keys: string[] = getKeys(axisGroup.keys, modelFieldsMap, usedKeys);

      if (!keys.length && (index >= sidesCount || (min || 0) > 0)) {
        return acc;
      }

      const groupConfig = axisGroup as T[AxisAssignmentGroup] & {
        thumbnails?: boolean;
        relative?: boolean;
      };

      const axisConfig: T[AxisAssignmentGroup] = {
        keys,
        scale: groupConfig?.scale ?? AxisScaleType.LINEAR,
        relative: groupConfig?.relative ?? false,
        guidelines: groupConfig?.guidelines ?? i < 2,
        thumbnails: groupConfig?.thumbnails ?? true
      };

      return {
        ...acc,
        [index++]: axisConfig
      };
    },
    sides?.reduce((acc, side) => ({ ...acc, [side]: {} }), {}) as T
  );

  return nextAxesConfig;
};

export const initVisualizationConfig = (props: {
  config?: AxisConfig;
  columns: AdBreakdownSpecsColumn[];
  includeThumbnail?: boolean;
  modelFieldsMap?: ModelFieldsMap;
  visualizationType: ChartType;
  breakdown: Breakdown | undefined | null;
}): AxisSettingsModelValue => {
  const { config, columns, modelFieldsMap, visualizationType } = props;

  const xConfig = buildAxisConfig<AxisConfig[AxisAssignment.X]>({
    visualizationType,
    axis: AxisAssignment.X,
    axisConfig: config?.[AxisAssignment.X] || {},
    columns,
    modelFieldsMap
  });

  const yConfig = buildAxisConfig<AxisConfig[AxisAssignment.Y]>({
    axis: AxisAssignment.Y,
    axisConfig: config?.[AxisAssignment.Y] || {},
    columns,
    modelFieldsMap,
    visualizationType
  });

  const seriesConfig = buildAxisConfig<AxisConfig[AxisAssignment.SERIES]>({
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
