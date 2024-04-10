import { ChartType } from '#/src/types/ChartType';
import { ContentItem } from '#/src/types/ContentItem';

export const getAdBreakdownResultQueryUrl = (
  contentItemId: ContentItem['id'],
  selectedChart: ChartType
) => `/content-item/${contentItemId}/answer`;
