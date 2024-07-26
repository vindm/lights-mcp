import { populateColumnsWithVisualizationColumns } from '#/src/hooks/AdBreakdownModel/columns/populateColumnsWithVisualizationColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const setVisualizationColumns = (
  modelData: AdBreakdownSpecs,
  axisColumns: (AdBreakdownSpecsColumn | string)[],
  axis: AxisAssignment,
  modelFieldsMap?: ModelFieldsMap,
  visualizationType: ChartType = modelData.config.selectedVisualization
) => {
  console.time('setVisualizationAxisColumns');
  const nextColumns =
    axis === AxisAssignment.Y
      ? // ensure selected visualization measurements are included in columns
        populateColumnsWithVisualizationColumns(modelData.columns, axisColumns)
      : modelData.columns;

  const nextVisualization = updateVisualizationColumns({
    modelData,
    axisColumns,
    axis,
    visualizationType,
    modelFieldsMap
  });

  const nextModelData = {
    ...modelData,
    columns: nextColumns,
    visualization: nextVisualization
  };

  console.timeEnd('setVisualizationAxisColumns');

  return nextModelData;
};
