import { InitModelContext } from '#/src/hooks/AdBreakdownModel/initModelSpecs';
import { buildVisualization } from '#/src/hooks/AdBreakdownModel/visualization/buildVisualization';
import { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';

export const initVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context: Pick<InitModelContext, 'modelFieldsMap'>
) => {
  console.time('initVisualization');
  specs.visualization = buildVisualization(specs, context);
  specs.visualizations = {} as AdBreakdownSpecs['visualizations'];
  console.timeEnd('initVisualization');
};
