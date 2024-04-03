import {
  getVisualizationColumns,
  getVisualizationConfig
} from '#/src/hooks/AdBreakdownModel/utils/index';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import { createColumn } from './columns';

export const updateAxisColumns = (
  modelData: AdBreakdownSpecs,
  newColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  viz?: ChartType
) => {
  const visualizationColumns = getVisualizationColumns(modelData, viz);

  return [
    ...visualizationColumns.filter((column) => column.axisAssignment !== axis),
    ...newColumns.map((field) => createColumn(field, axis))
  ];
};
export const getAxisColumns = (columns: AdBreakdownSpecsColumn[], axis: AxisAssignment) => {
  return (columns || []).filter((column) => column.axisAssignment === axis);
};
