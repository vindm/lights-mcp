import { ContentItem } from '#/packages/content-item/types/ContentItem';
import { ChartType } from '#/packages/model/types/ChartType';

export const getAdBreakdownResultQueryUrlByPublicKey = (
  contentItemId: ContentItem['publicKey'],
  selectedVisualization: ChartType
) =>
  [ChartType.LINE, ChartType.LINE_STACKED].includes(selectedVisualization)
    ? `/content-item/public-key/${contentItemId}/answer/line`
    : `/content-item/public-key/${contentItemId}/answer`;
