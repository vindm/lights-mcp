import type { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';

export type AdBreakdownResultQueryKey = [
  string,
  ContentItem['id'] | ContentItemPublicKey,
  DynamicAdBreakdownSpecs,
  boolean,
  number
];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  requestData: DynamicAdBreakdownSpecs,
  hash: number
): AdBreakdownResultQueryKey => {
  return ['getQueryResult', contentItemId, requestData, false, hash];
};
