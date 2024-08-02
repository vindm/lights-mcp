import type { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';

export type AdBreakdownResultQueryKey = [
  string,
  ContentItem['id'] | ContentItemPublicKey,
  DynamicAdBreakdownSpecs | null,
  boolean
];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  requestData: DynamicAdBreakdownSpecs | null,
  requestDataHash: string
): AdBreakdownResultQueryKey => {
  return ['getQueryResult', contentItemId, requestData, false, requestDataHash];
};
