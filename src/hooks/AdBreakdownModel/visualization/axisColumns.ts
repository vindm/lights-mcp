import {
  getVisualizationColumns,
  getVisualizationConfig
} from '#/src/hooks/AdBreakdownModel/utils';
import { buildAxisConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import type { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat } from '#/src/types/ModelField';
import { createColumn, sortColumnsByColumns } from '../utils/columns';

export const getVisualizationAxisColumns = (
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment
) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};

export const getLimitedVisualizationAxisColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
) => {
  const limit = visualizationConfigs[viz].axes[axis].limit || Infinity;
  const columns = getVisualizationAxisColumns(getVisualizationColumns(specs, viz), axis);

  console.log(axis, limit, columns);

  if (!limit || limit === Infinity) {
    return columns;
  }

  return columns.slice(0, limit ?? Infinity);
};

export const getLimitedVisualizationColumns = (
  specs: AdBreakdownSpecs,
  viz: ChartType = specs.config.selectedVisualization
) => {
  return [
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.X, viz),
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.Y, viz),
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.SERIES, viz)
  ];
};

export const updateVisualizationAxisColumns = (props: {
  modelData: AdBreakdownSpecs;
  axisColumns: (AdBreakdownSpecsColumn | string)[];
  axis: AxisAssignment;
  visualizationType?: ChartType;
  modelFieldsMap?: ModelFieldsMap;
  columns?: AdBreakdownSpecsColumn[];
}) => {
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFieldsMap,
    columns = modelData.columns
  } = props;

  const nextVisualizationColumns = addVisualizationAxisColumns(
    modelData,
    axisColumns,
    axis,
    visualizationType,
    columns
  );

  const nextVisualizationConfig = updateVisualizationAxisConfig(
    modelData,
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap,
    columns
  );

  return {
    columns: nextVisualizationColumns,
    config: nextVisualizationConfig
  };
};

export const addVisualizationAxisColumns = (
  modelData: AdBreakdownSpecs,
  newAxisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  visualizationType: ChartType,
  columns: AdBreakdownSpecsColumn[]
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = getVisualizationColumns(modelData, visualizationType);
  const updatedColumns = [
    ...visualizationColumns.filter((column) => column.axisAssignment !== axis),
    ...(newAxisColumns.map((field) => createColumn(field, axis)) as AdBreakdownSpecsColumn[])
  ].filter(Boolean);

  const sortedColumns = sortColumnsByColumns(updatedColumns, columns) as AdBreakdownSpecsColumn[];

  return sortedColumns;
};

export const updateVisualizationAxisConfig = (
  modelData: AdBreakdownSpecs,
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment,
  viz: ChartType,
  modelFieldsMap?: ModelFieldsMap
) => {
  const prevVisualizationConfig = getVisualizationConfig(modelData, viz).config as AxisConfig;

  const nextConfig = buildAxisConfig({
    axis,
    axisConfig: {},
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

export const groupVisualizationColumnKeysByFormat = (props: {
  keys?: string[];
  modelFieldsMap?: ModelFieldsMap;
}): {
  groupId: string;
  keys: string[];
  firstKey: string;
}[] => {
  const { keys, modelFieldsMap } = props;

  const order = new Set();

  const keyGroupsByFormat = (keys || []).reduce<Record<string, string[]>>((acc, key) => {
    const field = modelFieldsMap?.get(key);

    let groupId: string = field?.renderFormat || '';

    if (groupId === FieldRenderFormat.MONEY && field?.name.startsWith('Cost')) {
      groupId = groupId + '_cost';
    }

    order.add(groupId);

    return groupId
      ? {
          ...acc,
          [groupId]: [...(acc[groupId] || []), key]
        }
      : acc;
  }, {});

  const orderArr = Array.from(order);

  return Object.keys(keyGroupsByFormat)
    .sort((a, b) => (orderArr.indexOf(a) > orderArr.indexOf(b) ? 1 : -1))
    .map((groupId) => ({
      groupId,
      keys: keyGroupsByFormat[groupId],
      firstKey: keyGroupsByFormat[groupId][0]
    }));
};
