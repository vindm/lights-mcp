import { populateColumnsWithVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/columns/populateColumnsWithVisualizationColumns';
import { updateVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/updateVisualizationColumns';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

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
    config: {
      ...modelData.config,
      metricPreset: null,
      metricPresetMetrics: undefined
    },
    columns: nextColumns,
    visualization: nextVisualization
  };

  return nextModelData;
};
