import { compileColumnsRequestParams } from '#/src/hooks/AdBreakdownModel/columns/compileColumnsRequestParams';
import { compileVisualizationRequestParams } from '#/src/hooks/AdBreakdownModel/visualization/compileVisualizationRequestParams';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const compileRequestParams = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  return selectedChart === ChartType.TABLE
    ? compileColumnsRequestParams(modelData)
    : compileVisualizationRequestParams(modelData, selectedChart);
};
