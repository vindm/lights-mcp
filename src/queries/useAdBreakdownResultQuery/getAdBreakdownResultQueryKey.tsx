import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { ChartType } from '#/src/types/ChartType';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';

export type AdBreakdownResultQueryKey = [string, ContentItem['id'], ChartType, number, any];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  specs: AdBreakdownSpecs,
  selectedVisualization: ChartType = specs.config.selectedVisualization,
  hash?: number,
  requestData?: any
): AdBreakdownResultQueryKey => {
  hash || (hash = getAdBreakdownResultQueryHash(specs, selectedVisualization));

  return ['getQueryResult', contentItemId, selectedVisualization, hash, requestData];
};
