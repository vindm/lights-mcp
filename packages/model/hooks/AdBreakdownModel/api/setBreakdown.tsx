import {
  CustomBreakdown,
  CustomDimension
} from '#/packages/custom-dimension/types/CustomDimension';
import { updateSpecsColumnsByBreakdown } from '#/packages/model/hooks/AdBreakdownModel/columns/initColumns';
import { clearSort, resetPagination } from '#/packages/model/hooks/AdBreakdownModel/utils';
import {
  appendColumn,
  createBaseColumn,
  createColumn
} from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { updateVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import { updateVisualizationColumnsByBreakdown } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumnsByBreakdown';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import {
  VisualizationConfig,
  tablesConfig,
  visualizationsConfig
} from '#/packages/model/visualizationsConfig';
import { isDimension } from '#/packages/model-field';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const setBreakdown = (
  modelData: AdBreakdownSpecs,
  breakdown: Breakdown | Breakdown[],
  context: {
    allowedColumns: AdBreakdownSpecsColumn['propertyName'][];
    modelFieldsMap?: ModelFieldsMap;
  }
) => {
  const { allowedColumns, modelFieldsMap } = context || {};
  const breakdowns: (Breakdown | CustomBreakdown | CustomDimension)[] = Array.isArray(breakdown)
    ? breakdown
    : [breakdown].filter(Boolean);

  const decl =
    tablesConfig[
      (modelData.config.selectedVisualization || ChartType.TABLE) as keyof typeof tablesConfig
    ] || tablesConfig[ChartType.TABLE];

  const customBreakdownColumns = modelData.columns.filter(
    (col) => col.customBreakdown && !modelFieldsMap?.has(col.propertyName)
  );

  const breakdownsWithCustom = breakdowns.map((br) => {
    const custom = customBreakdownColumns.find((col) => col.propertyName === br);

    return custom
      ? ({
          name: custom.name,
          propertyName: custom.propertyName,
          expressions: custom.customBreakdown
        } as CustomBreakdown)
      : br;
  });

  const columnsForUpdate = modelData.columns.filter((column) => {
    const field = modelFieldsMap?.get(column.propertyName);
    const isDimensionField = isDimension(field);

    const isAllowed = !allowedColumns || allowedColumns.includes(column.propertyName);

    return !isDimensionField && isAllowed;
  });

  const nextColumns = updateSpecsColumnsByBreakdown(
    breakdownsWithCustom,
    columnsForUpdate,
    modelFieldsMap
  );

  const visualizationConfig = visualizationsConfig[
    modelData.config.selectedVisualization
  ] as VisualizationConfig;

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
    .forEach((column) => appendColumn(nextColumns, column));

  const customVisualizationBreakdownColumns = getVisualizationAxisColumns(
    modelData.visualization?.columns || [],
    visualizationConfig?.breakdownAxis
  )
    .filter((column) => column.customBreakdown)
    .filter((column) => !modelFieldsMap?.has(column.propertyName));

  const vizColumns = getVisualizationAxisColumns(
    modelData.visualization?.columns || [],
    visualizationConfig?.breakdownAxis
  ).filter(
    (column) => !column.customBreakdown && !isDimension(modelFieldsMap?.get(column.propertyName))
  );

  const breakdownColumns = breakdowns.map(
    (breakdown) =>
      (typeof breakdown === 'string' &&
        createColumn(
          customVisualizationBreakdownColumns.find((col) => col.propertyName === breakdown),
          visualizationConfig?.breakdownAxis
        )) ||
      (createColumn(
        typeof breakdown === 'string'
          ? breakdown
          : breakdown?.id
            ? breakdown.propertyName
            : breakdown,
        visualizationConfig?.breakdownAxis
      ) as AdBreakdownSpecsColumn)
  );

  const nextVisualization = updateVisualizationColumns({
    modelData,
    modelFieldsMap,
    visualizationType: modelData.config.selectedVisualization,
    axis: visualizationConfig?.breakdownAxis,
    axisColumns: [...breakdownColumns, ...vizColumns]
  });

  nextVisualization.columns = updateVisualizationColumnsByBreakdown(
    modelData.config.selectedVisualization,
    breakdownsWithCustom,
    nextVisualization.columns,
    modelFieldsMap
  );

  nextVisualization.columns
    ?.filter((column) => column.axisAssignment === AxisAssignment.Y)
    ?.forEach((field) => {
      appendColumn(nextColumns, createBaseColumn(field));
    });

  return {
    ...modelData,
    pagination: resetPagination(modelData.pagination),
    config: {
      ...modelData.config,
      breakdowns: breakdowns.map((breakdown) =>
        typeof breakdown === 'string' ? breakdown : breakdown.propertyName
      ),
      selectedRows: undefined,
      sort: clearSort(modelData.config, true)
    },
    columns: nextColumns,
    visualization: nextVisualization,
    visualizations: null
  };
};
