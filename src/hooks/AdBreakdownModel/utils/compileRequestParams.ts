import { DeepPartial } from 'react-hook-form';
import { compileColumnsRequestParams } from '#/src/hooks/AdBreakdownModel/columns/compileColumnsRequestParams';
import { compileVisualizationRequestParams } from '#/src/hooks/AdBreakdownModel/visualization/compileVisualizationRequestParams';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';

export const compileRequestParams = (
  modelData: DeepPartial<AdBreakdownSpecs>,
  selectedChart: ChartType = modelData.config?.selectedVisualization || ChartType.PREVIEW
): DynamicAdBreakdownSpecs => {
  return selectedChart === ChartType.TABLE || selectedChart === ChartType.PREVIEW
    ? compileColumnsRequestParams(modelData as Partial<AdBreakdownSpecs>)
    : compileVisualizationRequestParams(modelData as Partial<AdBreakdownSpecs>);
};
