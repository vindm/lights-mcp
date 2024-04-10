import { ChartType } from '#/src/types/ChartType';
import { ContentItem } from '#/src/types/ContentItem';

export const getAdBreakdownResultQueryUrlByPublicKey = (
  contentItemId: ContentItem['publicKey'],
  selectedChart: ChartType
) => `/content-item/public-key/${contentItemId}/answer`;
