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

  return columns.slice(0, limit ?? Infinity);
};

export const getLimitedVisualizationAxisColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const columns = getVisualizationAxisColumns(getVisualizationColumns(specs, viz), axis);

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

  return {
    ...modelData,
    columns: nextColumns,
    visualization: nextVisualization
  };
};

export const updateVisualizationAxisColumns = (props: {
  modelData: AdBreakdownSpecs;
  axisColumns: (AdBreakdownSpecsColumn | string)[];
  axis: AxisAssignment;
  visualizationType?: ChartType;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFieldsMap
  } = props;

  const nextVisualizationColumns = addVisualizationAxisColumns(
    modelData,
    axisColumns,
    axis,
    visualizationType
  );

  const nextVisualizationConfig = updateVisualizationAxisConfig(
    modelData,
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap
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
  visualizationType: ChartType
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = getVisualizationColumns(modelData, visualizationType);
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

export const updateSpecsVisualizationColumnsByBreakdown = (
  visualizationType: ChartType,
  breakdown: Breakdown,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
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

  return columns;
};
