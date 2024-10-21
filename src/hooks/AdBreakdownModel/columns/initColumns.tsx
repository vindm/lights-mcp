import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { tablesConfig, visualizationsConfig } from '#/src/config/visualizationsConfig';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import {
  getVisualizationColumns,
  shouldIncludeThumbnail
} from '#/src/hooks/AdBreakdownModel/utils';
import { appendColumn, createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

const clearColumns = ['thumbnailUrl', 'largeThumbnailUrl'];

export const initColumns = (specs: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  const { modelFieldsMap } = context;
  const breakdown = specs.config?.breakdown;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl =
    tablesConfig[selectedVisualization || ChartType.TABLE] || tablesConfig[ChartType.TABLE];

  let columns = (specs.columns || decl.defaultColumns)
    .map((field) => createBaseColumn(field || ''))
    .filter(
      (column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName))
    ) as AdBreakdownSpecsColumn[];

  columns = updateSpecsColumnsByBreakdown(breakdown, columns, modelFieldsMap);

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
    .filter((column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName)))
    .forEach((column) => appendColumn(columns, column));

  if (selectedVisualization && visualizationsConfig[selectedVisualization]) {
    getVisualizationColumns(specs as AdBreakdownSpecs)
      .filter((column) => column.axisAssignment === AxisAssignment.Y)
      .forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }

  specs.columns = columns;
};

export const updateSpecsColumnsByBreakdown = (
  breakdown: Breakdown,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap,
  withThumbnail = true
) => {
  if (!modelFieldsMap) {
    return columns;
  }

  columns = columns.filter((column) => !clearColumns.includes(column.propertyName));

  if (breakdown) {
    appendColumn(columns, createBaseColumn(breakdown));

    if (withThumbnail && shouldIncludeThumbnail(breakdown, modelFieldsMap)) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }
  }

  return columns;
};
