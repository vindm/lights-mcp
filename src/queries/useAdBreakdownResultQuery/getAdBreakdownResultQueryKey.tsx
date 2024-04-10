import type { AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemPublicKey } from '#/src/types/ContentItem';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';

export type PaginationConfig = {
  pageNumber: number;
  pageSize: number;
};
export type AdBreakdownResultQueryKey = [
  string,
  ContentItem['id'] | ContentItemPublicKey,
  ChartType,
  PaginationConfig | undefined,
  any | undefined,
  boolean
];

export const getAdBreakdownResultQueryKey = (
  contentItemId: ContentItem['id'],
  selectedVisualization: ChartType,
  paginationConfig?: PaginationConfig,
  requestData?: any
): AdBreakdownResultQueryKey => {
  return [
    'getQueryResult',
    contentItemId,
    selectedVisualization,
    paginationConfig,
    requestData,
    false
  ];
};
