import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { ChartType } from '#/packages/model/types/ChartType';

export const getAdBreakdownResultQueryUrl = (
  contentItemId: ContentItem['id'],
  selectedVisualization: ChartType
) =>
  [ChartType.LINE, ChartType.LINE_STACKED].includes(selectedVisualization)
    ? `/content-item/${contentItemId}/answer/line`
    : `/content-item/${contentItemId}/answer`;
