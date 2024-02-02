import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';

export type AdBreakdownResultQueryKey = [
  string,
  ContentItem['id'] | ContentItemPublicKey,
  ChartType,
  number | undefined,
  any | undefined,
  boolean
];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number,
  requestData?: any
): AdBreakdownResultQueryKey => {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return ['getQueryResult', contentItemId, selectedVisualization, hash, requestData, false];
};
