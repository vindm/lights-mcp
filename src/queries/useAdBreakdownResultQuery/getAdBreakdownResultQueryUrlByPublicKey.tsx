import { ContentItem } from '#/packages/content-items/types/ContentItem';

export const getAdBreakdownResultQueryUrlByPublicKey = (contentItemId: ContentItem['publicKey']) =>
  `/content-item/public-key/${contentItemId}/answer`;
