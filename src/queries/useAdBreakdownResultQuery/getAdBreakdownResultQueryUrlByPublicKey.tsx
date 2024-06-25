import { ContentItem } from '#/src/types/ContentItem';

export const getAdBreakdownResultQueryUrlByPublicKey = (contentItemId: ContentItem['publicKey']) =>
  `/content-item/public-key/${contentItemId}/answer`;
