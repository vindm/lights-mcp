import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const initSpecsVisualizations = (
  specs: Partial<AdBreakdownSpecs>,
  context: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  console.time('initSpecsVisualizations');
  specs.visualization = buildVisualization(specs, context);
  specs.visualizations = {} as AdBreakdownSpecs['visualizations'];
  console.timeEnd('initSpecsVisualizations');
};
