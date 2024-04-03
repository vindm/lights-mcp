import { compileTableRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileTableRequestParams';
import { compileVisualizationRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileVisualizationRequestParams';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const compileRequestParams = (
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization
): DynamicAdBreakdownSpecs => {
  return selectedChart === ChartType.TABLE
    ? compileTableRequestParams(modelData)
    : compileVisualizationRequestParams(modelData, selectedChart);
};
