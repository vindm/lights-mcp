import { isDimension } from '#/packages/model-field';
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

export const initColumns = (specs: Partial<AdBreakdownSpecs>, context?: InitModelContext) => {
  const { modelFieldsMap } = context || {};
  const breakdowns = specs.config?.breakdowns;
  const selectedVisualization = specs.config?.selectedVisualization;
  const decl =
    tablesConfig[selectedVisualization || ChartType.TABLE] || tablesConfig[ChartType.TABLE];

  let columns = (specs.columns || decl.defaultColumns)
    .map((field) => createBaseColumn(field || ''))
    .filter(
      (column) => column && (!modelFieldsMap || modelFieldsMap.has(column.propertyName))
    ) as AdBreakdownSpecsColumn[];

  columns = updateSpecsColumnsByBreakdown(breakdowns, columns, modelFieldsMap);

  decl.requiredColumns
    ?.map((column) => createBaseColumn(column))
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
  breakdown: Breakdown | Breakdown[],
  columns: AdBreakdownSpecsColumn[],
  modelFieldsMap?: ModelFieldsMap,
  withThumbnail = true
) => {
  if (!modelFieldsMap) {
    return columns;
  }

  const breakdowns = Array.isArray(breakdown) ? breakdown : [breakdown].filter(Boolean);

  columns = columns.filter((column) => !clearColumns.includes(column.propertyName));

  if (breakdowns.length) {
    columns = columns.filter((column) => !isDimension(modelFieldsMap.get(column.propertyName)));

    breakdowns.forEach((breakdown) => {
      appendColumn(columns, createBaseColumn(breakdown));
    });

    if (withThumbnail && shouldIncludeThumbnail(breakdowns, modelFieldsMap)) {
      appendColumn(columns, createBaseColumn('thumbnailUrl'));
    }
  }

  return columns;
};
