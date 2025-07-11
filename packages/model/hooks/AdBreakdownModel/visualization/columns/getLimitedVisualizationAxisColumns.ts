import { getVisualizationAxisColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/getVisualizationAxisColumns';
import { limitVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/limitVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

export const getLimitedVisualizationColumns = (
  specs: AdBreakdownSpecs,
  axis: AxisAssignment,
  viz: ChartType = specs.config.selectedVisualization,
  limited = true
): AdBreakdownSpecsColumn[] => {
  const axisColumns = getVisualizationAxisColumns(specs?.visualization?.columns, axis);

  const limitedAxisColumns = limited
    ? limitVisualizationColumns<AdBreakdownSpecsColumn>(axisColumns, viz, axis)
    : axisColumns;

  return limitedAxisColumns;
};
