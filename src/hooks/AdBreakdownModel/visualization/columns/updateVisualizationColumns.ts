import { addVisualizationColumns } from '#/src/hooks/AdBreakdownModel/visualization/columns/addVisualizationColumns';
import { updateVisualizationConfig } from '#/src/hooks/AdBreakdownModel/visualization/config/updateVisualizationConfig';
import { ModelFieldsMap } from '#/src/hooks/useModelFields';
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
  console.time('updateVisualizationAxisColumns');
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
      visualization: {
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
    },
    nextVisualizationColumns,
    axis,
    visualizationType,
    modelFieldsMap
  );

  console.timeEnd('updateVisualizationAxisColumns');

  return {
    columns: nextVisualizationColumns,
    config: nextVisualizationConfig
  };
};
