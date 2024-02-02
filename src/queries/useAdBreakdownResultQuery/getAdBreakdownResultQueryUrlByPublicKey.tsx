import { ContentItem } from '#/src/types/ContentItem';
import { ChartType } from '#/src/types/ChartType';

export const getAdBreakdownResultQueryUrlByPublicKey = (
  contentItemId: ContentItem['publicKey'],
  selectedChart: ChartType
) => `/content-item/public-key/${contentItemId}/${selectedChart.toLowerCase()}/result`;
