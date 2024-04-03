import { ContentItem } from '#/src/types/ContentItem';

export const getAdBreakdownResultQueryUrl = (contentItemId: ContentItem['id']) =>
  `/content-item/${contentItemId}/answer`;
