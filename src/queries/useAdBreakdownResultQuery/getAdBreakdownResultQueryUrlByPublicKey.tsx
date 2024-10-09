import { ContentItem } from '#/packages/content-item/types/ContentItem';

export const getAdBreakdownResultQueryUrlByPublicKey = (contentItemId: ContentItem['publicKey']) =>
  `/content-item/public-key/${contentItemId}/answer`;
