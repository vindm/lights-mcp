import type { ContentItem, ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import type { DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';

export type AdBreakdownResultQueryKey = [
  string,
  ContentItem['id'] | ContentItemPublicKey,
  DynamicAdBreakdownSpecs | null,
  boolean,
  string
];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  requestData: DynamicAdBreakdownSpecs | null,
  requestDataHash?: string
): AdBreakdownResultQueryKey => {
  return ['getQueryResult', contentItemId, requestData, false, requestDataHash || null];
};
