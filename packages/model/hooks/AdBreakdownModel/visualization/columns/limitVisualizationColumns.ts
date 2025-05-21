import { AxisAssignment } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { visualizationsConfig } from '#/packages/model/visualizationsConfig';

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
