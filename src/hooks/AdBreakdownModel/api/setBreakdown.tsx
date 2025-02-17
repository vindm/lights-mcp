import { ModelFieldType } from '#/packages/model-field';
import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import type { Breakdown } from '#/packages/model-field/types/Breakdown';
import { VisualizationConfig, visualizationsConfig } from '#/src/config/visualizationsConfig';
import { updateSpecsColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/columns/initColumns';
import { clearSort, resetPagination } from '#/src/hooks/AdBreakdownModel/utils';
import { createColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { getVisualizationAxisColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import { updateVisualizationColumnsByBreakdown } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumnsByBreakdown';
import { AdBreakdownSpecs, AdBreakdownSpecsColumn } from '#/src/types/AdBreakdownModel';

export const setBreakdown = (
  modelData: AdBreakdownSpecs,
  breakdown: Breakdown | Breakdown[],
  context: {
    allowedColumns: AdBreakdownSpecsColumn['propertyName'][];
    modelFieldsMap?: ModelFieldsMap;
  }
) => {
  const { allowedColumns, modelFieldsMap } = context || {};
  const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);

  const nextColumns = updateSpecsColumnsByBreakdown(
    breakdowns,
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

  const nextVisualization = updateVisualizationColumns({
    modelData,
    modelFieldsMap,
    visualizationType: modelData.config.selectedVisualization,
    axis: visualizationConfig?.breakdownAxis,
    axisColumns: [
      ...breakdowns.map(
        (breakdown) =>
          createColumn(breakdown, visualizationConfig?.breakdownAxis) as AdBreakdownSpecsColumn
      ),
      ...(getVisualizationAxisColumns(
        modelData.visualization?.columns || [],
        visualizationConfig?.breakdownAxis
      ).filter(
        (column) =>
          !modelData.config.breakdowns.includes(column.propertyName) &&
          !breakdowns.includes(column.propertyName)
      ) as AdBreakdownSpecsColumn[])
    ]
  });

  nextVisualization.columns = updateVisualizationColumnsByBreakdown(
    modelData.config.selectedVisualization,
    breakdowns,
    nextVisualization.columns,
    modelFieldsMap
  );

  return {
    ...modelData,
    pagination: resetPagination(modelData.pagination),
    config: {
      ...modelData.config,
      breakdown: breakdowns[0],
      breakdowns,
      selectedRows: undefined,
      sort: clearSort(modelData.config, true)
    },
    columns: nextColumns,
    visualization: nextVisualization,
    visualizations: null
  };
};
