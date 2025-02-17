import { ModelFieldsMap } from '#/packages/model-field/hooks/useModelFieldsByAdsAccountIds';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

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
