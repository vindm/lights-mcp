import { ContentItem } from '#/packages/content-item/types/ContentItem';

export const getAdBreakdownResultQueryUrl = (contentItemId: ContentItem['id']) =>
  `/content-item/${contentItemId}/answer`;
