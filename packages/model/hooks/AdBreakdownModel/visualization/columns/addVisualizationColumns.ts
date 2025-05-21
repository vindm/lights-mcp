import { getVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/utils';
import { createColumn } from '#/packages/model/hooks/AdBreakdownModel/utils/columns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';

export const addVisualizationColumns = (
  modelData: AdBreakdownSpecs,
  newAxisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = modelData.visualization?.columns;

  const existingColumns =
    visualizationColumns?.filter((column) => column.axisAssignment !== axis) || [];

  const finalNewColumns = newAxisColumns.map((field) =>
    typeof field === 'string' ? createColumn(field, axis) : field
  ) as AdBreakdownSpecsColumn[];

  return [...existingColumns, ...finalNewColumns].filter(Boolean);
};
