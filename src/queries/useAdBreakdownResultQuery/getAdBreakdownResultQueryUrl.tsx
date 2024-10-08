import { ContentItem } from '#/packages/content-items/types/ContentItem';

export const getAdBreakdownResultQueryUrl = (contentItemId: ContentItem['id']) =>
  `/content-item/${contentItemId}/answer`;
