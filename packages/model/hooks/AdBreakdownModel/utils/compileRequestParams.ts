import { DeepPartial } from 'react-hook-form';
import { ContentItemType } from '#/packages/content-item/types/ContentItem';
import { compileColumnsRequestParams } from '#/packages/model/hooks/AdBreakdownModel/columns/compileColumnsRequestParams';
import { compileVisualizationRequestParams } from '#/packages/model/hooks/AdBreakdownModel/visualization/compileVisualizationRequestParams';
import { AdBreakdownSpecs, DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { compileSegmentRequestParams } from './complieSegmentRequestParams';

export const compileRequestParams = (
  modelData: DeepPartial<AdBreakdownSpecs>,
  selectedChart: ChartType = modelData.config?.selectedVisualization || ChartType.PREVIEW,
  type?: ContentItemType
): DynamicAdBreakdownSpecs => {
  if (type === ContentItemType.CATEGORIZATION_REPORT) {
    const activeTab = modelData.config?.activeTab;
    const segment = modelData.segments?.[activeTab || 0];

    const segmentModelData = compileSegmentRequestParams({ segment, modelData });

    return compileColumnsRequestParams(segmentModelData as Partial<AdBreakdownSpecs>);
  }

  return selectedChart === ChartType.TABLE || selectedChart === ChartType.PREVIEW
    ? compileColumnsRequestParams(modelData as Partial<AdBreakdownSpecs>)
    : compileVisualizationRequestParams(modelData as Partial<AdBreakdownSpecs>);
};
