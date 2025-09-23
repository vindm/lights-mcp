import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { InitModelContext } from '#/packages/model/hooks/AdBreakdownModel/initModelSpecs';
import { buildVisualization } from '#/packages/model/hooks/AdBreakdownModel/visualization/buildVisualization';
import { AdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';

export const initVisualization = (
  specs: Partial<AdBreakdownSpecs>,
  context?: Pick<InitModelContext, 'modelFieldsMap' | 'reportType'>
) => {
  if (context?.reportType === ContentItemType.CATEGORIZATION_REPORT) {
    return;
  }

  specs.visualization = buildVisualization(specs, context);
  specs.visualizations = {} as AdBreakdownSpecs['visualizations'];
};
