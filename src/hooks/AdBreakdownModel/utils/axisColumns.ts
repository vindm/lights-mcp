import type { ChartType } from '#/src/types/ChartType';
import type {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { createColumn } from './columns';

export const updateAxisColumns = (
  modelData: AdBreakdownSpecs,
  newColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  viz?: ChartType
) => {
  viz || (viz = modelData.config.selectedVisualization);

  const visualization = modelData.visualizations[viz];

  return [
    ...visualization.columns.filter((column) => column.axisAssignment !== axis),
    ...newColumns.map((field) => createColumn(field, axis))
  ];
};
export const getAxisColumns = (columns: AdBreakdownSpecsColumn[], axis: AxisAssignment) => {
  return columns.filter((column) => column.axisAssignment === axis);
};
