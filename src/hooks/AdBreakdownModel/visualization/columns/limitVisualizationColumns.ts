import { visualizationsConfig } from '#/src/config/visualizationsConfig';
import { AxisAssignment } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const limitVisualizationColumns = <T>(
  columns: T[],
  viz: ChartType,
  axis: AxisAssignment
): T[] => {
  const limit = visualizationsConfig[viz]?.axes[axis].max || Infinity;

  if (!limit || limit === Infinity) {
    return columns;
  }

  return columns.slice(0, limit);
};
