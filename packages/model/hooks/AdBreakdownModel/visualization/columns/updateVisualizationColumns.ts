import { addVisualizationColumns } from '#/packages/model/hooks/AdBreakdownModel/visualization/columns/addVisualizationColumns';
import { updateVisualizationConfig } from '#/packages/model/hooks/AdBreakdownModel/visualization/config/updateVisualizationConfig';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const updateVisualizationColumns = (props: {
  modelData: AdBreakdownSpecs;
  axisColumns: (AdBreakdownSpecsColumn | string)[];
  axis: AxisAssignment;
  visualizationType?: ChartType;
  modelFieldsMap?: ModelFieldsMap;
}) => {
  const {
    modelData,
    axisColumns,
    axis,
    visualizationType = modelData.config.selectedVisualization,
    modelFieldsMap
  } = props;

  const nextVisualizationColumns = addVisualizationColumns(modelData, axisColumns, axis);

  const nextVisualizationConfig = updateVisualizationConfig(
    {
      ...modelData,
      visualization: modelData.visualization.config?.[axis]?.[0]
        ? {
            ...modelData.visualization,
            config: {
              ...modelData.visualization.config,
              [axis]: {
                [0]: {
                  ...modelData.visualization.config[axis][0],
                  keys: undefined
                }
              }
            }
          }
        : modelData.visualization
    },
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap
  );

  return {
    columns: nextVisualizationColumns,
    config: nextVisualizationConfig
  };
};
