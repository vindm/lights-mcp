import { columnsDeclaration } from '#/src/hooks/AdBreakdownModel/columns/columnsDeclaration';
import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import {
  getVisualizationColumns,
  shouldIncludeThumbnail
} from '#/src/hooks/AdBreakdownModel/utils';
import { appendColumn, createBaseColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { Breakdown } from '#/src/types/Breakdown';

const clearColumns = ['thumbnailUrl', 'largeThumbnailUrl'];

export const initSpecsColumns = (specs: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  console.time('initSpecsColumns');
  const { modelFieldsMap } = context;
  const breakdown = specs.config?.breakdown;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl = columnsDeclaration;

  let columns = (specs.columns || decl.defaultColumns)
    .map((field) => createBaseColumn(field || ''))
    .filter(
      (column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName))
    ) as AdBreakdownSpecsColumn[];

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
    .filter((column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName)))
    .forEach((column) => appendColumn(columns, column));

  columns = updateSpecsColumnsByBreakdown(breakdown, columns, modelFieldsMap);

  if (selectedVisualization) {
    getVisualizationColumns(specs as AdBreakdownSpecs)
      .filter((column) => column.axisAssignment === AxisAssignment.Y)
      .forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }
  console.timeEnd('initSpecsColumns');

  specs.columns = columns;
};

export const updateSpecsColumnsByBreakdown = (
  breakdown: Breakdown,
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap
) => {
  columns = columns.filter((column) => !clearColumns.includes(column.propertyName));

  if (breakdown) {
    appendColumn(columns, createBaseColumn(breakdown));

    if (shouldIncludeThumbnail(breakdown, modelFieldsMap)) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }
  }

  return columns;
};
