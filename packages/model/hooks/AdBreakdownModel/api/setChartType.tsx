import { buildVisualization } from '#/packages/model/hooks/AdBreakdownModel/visualization/buildVisualization';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { ModelFieldsMap } from '#/packages/model-field/types/ModelFieldsMap';

export const setChartType = (
  modelData: AdBreakdownSpecs,
  value: ChartType,
  context: {
    modelFieldsMap?: ModelFieldsMap;
  }
) => {
  const nextVisualizationInput = {
    ...modelData,
    config: {
      ...modelData.config,
      selectedVisualization: value
    },
    visualization: {
      ...modelData.visualization,
      config: undefined
    }
  } as AdBreakdownSpecs;

  const nextVisualization = buildVisualization(nextVisualizationInput, {
    modelFieldsMap: context.modelFieldsMap
  });

  return {
    ...modelData,
    config: {
      ...modelData.config,
      selectedVisualization: value
    },
    visualization: nextVisualization
  };
};
