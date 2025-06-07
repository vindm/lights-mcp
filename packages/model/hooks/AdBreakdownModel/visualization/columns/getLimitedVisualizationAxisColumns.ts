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
  viz: ChartType = specs.config.selectedVisualization
): AdBreakdownSpecsColumn[] => {
  const axisColumns = getVisualizationAxisColumns(specs?.visualization?.columns, axis);

  const limitedAxisColumns = limitVisualizationColumns<AdBreakdownSpecsColumn>(
    axisColumns,
    viz,
    axis
  );

  return limitedAxisColumns;
};
