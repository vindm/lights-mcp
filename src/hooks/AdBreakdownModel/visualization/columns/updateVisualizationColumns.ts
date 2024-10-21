import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { addVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/addVisualizationColumns';
import { updateVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/config/updateVisualizationConfig';
import {
  AdBreakdownSpecs,
  AdBreakdownSpecsColumn,
  AxisAssignment
} from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
