import type { ContentItemPublicKey } from '#/packages/content-item/types/ContentItem';
import type { DynamicAdBreakdownSpecs } from '#/packages/model/types/AdBreakdownModel';
import type { AdBreakdownResultQueryKey } from './getAdBreakdownResultQueryKey';

export const getAdBreakdownResultQueryKeyByPublicKey = (
  contentItemPublicKey: ContentItemPublicKey,
  requestData: DynamicAdBreakdownSpecs | null,
  requestDataHash?: string
): AdBreakdownResultQueryKey => {
  return [
    'getQueryResultByPublicKey',
    contentItemPublicKey,
    requestData,
    true,
    requestDataHash || null
  ];
};
