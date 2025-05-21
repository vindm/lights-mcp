import { DeepPartial } from 'react-hook-form';
import { compileColumnsRequestParams } from '#/packages/model/hooks/AdBreakdownModel/columns/compileColumnsRequestParams';
import { compileVisualizationRequestParams } from '#/packages/model/hooks/AdBreakdownModel/visualization/compileVisualizationRequestParams';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';

export const compileRequestParams = (
  modelData: DeepPartial<AdBreakdownSpecs>,
  selectedChart: ChartType = modelData.config?.selectedVisualization || ChartType.PREVIEW
): DynamicAdBreakdownSpecs => {
  return selectedChart === ChartType.TABLE || selectedChart === ChartType.PREVIEW
    ? compileColumnsRequestParams(modelData as Partial<AdBreakdownSpecs>)
    : compileVisualizationRequestParams(modelData as Partial<AdBreakdownSpecs>);
};
