import { ModelFieldType, isDimension } from '#/packages/model-field';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';
import { VisualizationConfig, visualizationsConfig } from '#/src/config/visualizationsConfig';
import { updateSpecsColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import { clearSort, resetPagination } from '#/src/hooks/AdBreakdownModel/utils';
import { createColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import { updateVisualizationColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumnsByBreakdown';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';
import { CustomBreakdown, CustomDimension } from '#/src/types/CustomDimension';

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

  const nextColumns = updateSpecsColumnsByBreakdown(
    breakdownsWithCustom,
    modelData.columns.filter(
      (column) =>
        modelFieldsMap?.get(column.propertyName)?.fieldType !== ModelFieldType.DIMENSION &&
        (!allowedColumns || allowedColumns.includes(column.propertyName))
    ),
    modelFieldsMap
  );

  const visualizationConfig = visualizationsConfig[
    modelData.config.selectedVisualization
  ] as VisualizationConfig;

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
