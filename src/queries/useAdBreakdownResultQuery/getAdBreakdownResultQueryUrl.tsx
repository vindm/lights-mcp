import { ContentItem } from '#/src/types/ContentItem';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryUrl = (
  contentItemId: ContentItem['id'],
  selectedChart: ChartType
) => `/content-item/${contentItemId}/${selectedChart.toLowerCase()}/result`;
