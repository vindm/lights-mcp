import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { populateColumnsWithVisualizationColumns } from '#/src/hooks/AdBreakdownModel/columns/populateColumnsWithVisualizationColumns';
import { updateVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const setVisualizationColumns = (
  modelData: AdBreakdownSpecs,
  value: {
    axisColumns: (AdBreakdownSpecsColumn | string)[];
    axis: AxisAssignment;
  },
  context: {
    modelFieldsMap?: ModelFieldsMap;
    visualizationType?: ChartType;
  }
) => {
  const { axis, axisColumns } = value;
  const { modelFieldsMap, visualizationType = modelData.config.selectedVisualization } = context;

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

  return nextModelData;
};
