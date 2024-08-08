import type { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownResultQueryKey } from './getAdBreakdownResultQueryKey';

export const getAdBreakdownResultQueryKeyByPublicKey = (
  contentItemPublicKey: ContentItemPublicKey,
  requestData: DynamicAdBreakdownSpecs | null,
  requestDataHash: string
): AdBreakdownResultQueryKey => {
  return ['getQueryResultByPublicKey', contentItemPublicKey, requestData, true, requestDataHash];
};
