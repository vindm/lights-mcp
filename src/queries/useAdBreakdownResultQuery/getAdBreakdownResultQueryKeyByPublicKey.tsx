import type { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownResultQueryKey } from './getAdBreakdownResultQueryKey';

export const getAdBreakdownResultQueryKeyByPublicKey = (
  contentItemPublicKey: ContentItemPublicKey,
  selectedVisualization: ChartType,
  requestData: DynamicAdBreakdownSpecs,
  hash: number
): AdBreakdownResultQueryKey => {
  return [
    'getQueryResultByPublicKey',
    contentItemPublicKey,
    selectedVisualization,
    requestData,
    true,
    hash
  ];
};
