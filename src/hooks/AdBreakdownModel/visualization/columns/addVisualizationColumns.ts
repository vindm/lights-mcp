import { getVisualizationColumns } from '#/src/hooks/AdBreakdownModel/utils';
import { createColumn } from '#/src/hooks/AdBreakdownModel/utils/columns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';

export const addVisualizationColumns = (
  modelData: AdBreakdownSpecs,
  newAxisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment
): AdBreakdownSpecsColumn[] => {
  const visualizationColumns = getVisualizationColumns(modelData);

  const updatedColumns = [
    ...(visualizationColumns?.filter((column) => column.axisAssignment !== axis) || []),
    ...(newAxisColumns.map((field) => createColumn(field, axis)) as AdBreakdownSpecsColumn[])
  ].filter(Boolean);

  return updatedColumns;
};
