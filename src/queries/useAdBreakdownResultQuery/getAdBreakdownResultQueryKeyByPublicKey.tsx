import type { ChartType } from '#/src/types/ChartType';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ContentItemPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownResultQueryKey } from './getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';

export const getAdBreakdownResultQueryKeyByPublicKey = (
  contentItemPublicKey: ContentItemPublicKey,
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number,
  requestData?: any
): AdBreakdownResultQueryKey => {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return [
    'getQueryResultByPublicKey',
    contentItemPublicKey,
    selectedVisualization,
    hash,
    requestData,
    true
  ];
};
