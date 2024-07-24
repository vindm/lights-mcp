import { populateColumnsWithVisualizationColumns } from '#/src/hooks/AdBreakdownModel/columns/populateColumnsWithVisualizationColumns';
import {
  getVisualizationColumns,
  shouldIncludeThumbnail
} from '#/src/hooks/AdBreakdownModel/utils';
import { buildAxisConfig } from '#/src/hooks/AdBreakdownModel/visualization/initVisualizationConfig';
import { visualizationConfigs } from '#/src/hooks/AdBreakdownModel/visualization/visualizationConfigs';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import { AxisConfig } from '#/src/types/AdBreakdownChartSettingsModel';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import { FieldRenderFormat, ModelFieldType } from '#/src/types/ModelField';
import { appendColumn, createColumn, createSeriesAxisColumn } from '../utils/columns';

export const getVisualizationAxisColumns = (
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment
) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};

export const limitAxisColumns = (
  columns: AdBreakdownSpecsColumn[],
  viz: ChartType,
  axis: AxisAssignment
): AdBreakdownSpecsColumn[] => {
  const limit = visualizationConfigs[viz]?.axes[axis].max || Infinity;

  if (!limit || limit === Infinity) {
    return columns;
  }

  return columns.slice(0, limit);
};

export const getLimitedVisualizationAxisColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const keys = Object.values(specs.visualization.config[axis])
    .map((group) => group.keys)
    .flat()
    .filter(Boolean);

  const columns = specs.visualization.columns.filter((c) =>
    keys.includes(c.propertyName)
  ) as AdBreakdownSpecsColumn[];

  return limitAxisColumns(columns, viz, axis);
};

export const getLimitedVisualizationColumns = (
  specs: AdBreakdownSpecs,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  return [
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.X, viz),
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.Y, viz),
    ...getLimitedVisualizationAxisColumns(specs, AxisAssignment.SERIES, viz)
  ];
};

export const setVisualizationAxisColumns = (
  modelData: AdBreakdownSpecs,
  axisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  modelFieldsMap?: ModelFieldsMap,
  visualizationType: ChartType = modelData.config.selectedVisualization
) => {
  console.time('setVisualizationAxisColumns');
  const nextColumns =
    axis === AxisAssignment.Y
      ? // ensure selected visualization measurements are included in columns
        populateColumnsWithVisualizationColumns(modelData.columns, axisColumns)
      : modelData.columns;

  const nextVisualization = updateVisualizationAxisColumns({
    modelData,
    axisColumns,
    axis,
    visualizationType,
    modelFieldsMap
  });

  const nextModelData = {
    ...modelData,
    columns: nextColumns,
    visualization: nextVisualization
  };

  console.timeEnd('setVisualizationAxisColumns');

  return nextModelData;
};

export const updateVisualizationAxisColumns = (props: {
  modelData: AdBreakdownSpecs;
  axisColumns: (AdBreakdownSpecsColumn | string)[];
  axis: AxisAssignment;
  visualizationType?: ChartType;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  console.time('updateVisualizationAxisColumns');
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFieldsMap
  } = props;

  const nextVisualizationColumns = addVisualizationAxisColumns(modelData, axisColumns, axis);

  const nextVisualizationConfig = updateVisualizationAxisConfig(
    modelData,
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap
  );

  console.timeEnd('updateVisualizationAxisColumns');

  return {
    columns: nextVisualizationColumns,
    config: nextVisualizationConfig
  };
};

export const addVisualizationAxisColumns = (
  modelData: AdBreakdownSpecs,
  newAxisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = getVisualizationColumns(modelData);

  const updatedColumns = [
    ...visualizationColumns.filter((column) => column.axisAssignment !== axis),
    ...(newAxisColumns.map((field) => createColumn(field, axis)) as AdBreakdownSpecsColumn[])
  ].filter(Boolean);

  return updatedColumns;
};

export const updateVisualizationAxisConfig = (
  modelData: AdBreakdownSpecs,
  columns: AdBreakdownSpecsColumn[],
  axis: AxisAssignment,
  viz: ChartType,
  modelFieldsMap?: ModelFieldsMap
) => {
  console.time('updateVisualizationAxisConfig');
  const prevVisualizationConfig = modelData.visualization.config as AxisConfig;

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

  console.timeEnd('updateVisualizationAxisConfig');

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
  console.time('groupVisualizationColumnKeysByFormat');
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

  const result = Object.keys(keyGroupsByFormat)
    .sort((a, b) => (orderArr.indexOf(a) > orderArr.indexOf(b) ? 1 : -1))
    .map((groupId) => ({
      groupId,
      keys: keyGroupsByFormat[groupId],
      firstKey: keyGroupsByFormat[groupId][0]
    }));

  console.timeEnd('groupVisualizationColumnKeysByFormat');

  return result;
};

export const updateSpecsVisualizationColumnsByBreakdown = (
  visualizationType: ChartType,
  breakdown: Breakdown,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
  console.time('updateSpecsVisualizationColumnsByBreakdown');
  columns = columns.filter((column) => {
    return (
      column.propertyName === 'dateStart' ||
      column.propertyName === 'countAdId' ||
      !modelFieldsMap ||
      ![ModelFieldType.DIMENSION, ModelFieldType.CUSTOM_DIMENSION].includes(
        modelFieldsMap.get(column.propertyName)?.fieldType
      )
    );
  });

  visualizationConfigs[visualizationType] &&
    appendColumn(
      columns,
      createColumn(breakdown, visualizationConfigs[visualizationType]?.breakdownAxis)
    );

  if (shouldIncludeThumbnail(breakdown, modelFieldsMap)) {
    appendColumn(columns, createSeriesAxisColumn('thumbnailUrl'));

    if (visualizationType === ChartType.GALLERY) {
      ['assetType', 'largeThumbnailUrl'].filter(Boolean).forEach((field) => {
        appendColumn(columns, createSeriesAxisColumn(field));
      });
    }
  } else if (visualizationType === ChartType.GALLERY && breakdown === 'assetType') {
    appendColumn(columns, createSeriesAxisColumn('assetType'));
  }
  console.timeEnd('updateSpecsVisualizationColumnsByBreakdown');

  return columns;
};
