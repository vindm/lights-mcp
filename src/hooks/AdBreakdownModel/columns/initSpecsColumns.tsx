import { BREAKDOWN_FIELDS } from '#/src/components/filters/AdBreakdownFilter/constants';
import { columnsDeclaration } from '#/src/hooks/AdBreakdownModel/columns/columnsDeclaration';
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
import { Breakdown } from '#/src/types/Breakdown';

const clearColumns = ['thumbnailUrl', 'largeThumbnailUrl'];

export const initSpecsColumns = (specs: Partial<AdBreakdownSpecs>, context: InitModelContext) => {
  const { modelFieldsMap } = context;
  const breakdown = specs.config?.breakdown;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl = columnsDeclaration;

  let columns = (specs.columns || decl.defaultColumns)
    .map((field) => createBaseColumn(field || ''))
    .filter(
      (column) =>
        column &&
        !clearColumns.includes(column.propertyName) &&
        (!modelFieldsMap || modelFieldsMap.has(column.propertyName))
    ) as AdBreakdownSpecsColumn[];

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
    .filter((column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName)))
    .forEach((column) => appendColumn(columns, column));

  if (breakdown) {
    columns = columns.filter(
      (column) => !BREAKDOWN_FIELDS.includes(column.propertyName as Breakdown)
    );
    appendColumn(columns, createBaseColumn(breakdown));

    if (shouldIncludeThumbnail(breakdown)) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }
  }

  if (selectedVisualization) {
    getVisualizationColumns(specs as AdBreakdownSpecs)
      .filter((column) => column.axisAssignment === AxisAssignment.Y)
      .forEach((field) => {
        appendColumn(columns, createBaseColumn(field));
      });
  }

  specs.columns = columns;
};
