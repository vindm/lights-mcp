import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItemPublicKey } from '#/src/types/ContentItem';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';
import type { AdBreakdownResultQueryKey } from './getAdBreakdownResultQueryKey';
import { PaginationConfig } from './getAdBreakdownResultQueryKey';

export const getAdBreakdownResultQueryKeyByPublicKey = (
  contentItemPublicKey: ContentItemPublicKey,
  selectedVisualization: ChartType,
  paginationConfig?: PaginationConfig,
  requestData?: any
): AdBreakdownResultQueryKey => {
  return [
    'getQueryResultByPublicKey',
    contentItemPublicKey,
    selectedVisualization,
    paginationConfig,
    requestData,
    true
  ];
};
