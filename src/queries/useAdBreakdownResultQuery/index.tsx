import { useEffect, useMemo, useRef } from 'react';
import { useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';
import { useQueryResultPusher } from './useQueryResultPusher';
import { DefaultError } from '@tanstack/query-core';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';

const request = (uuid: ContentItem['id'], type: ChartType) =>
  httpClient.get(getAdBreakdownResultQueryUrl(uuid, type)).then((res) => {
    if (res?.status === 'NOT_SET') {
      throw new Error('Report is not ready');
    }

    return res;
  });

export function useAdBreakdownResultQuery(
  model: AdBreakdownModel,
  selectedChart: ChartType,
  opts?: {
    enabled?: boolean;
    public?: boolean;
    keepPreviousData?: boolean;
    refetchOnWindowFocus?: boolean;
  }
): UseQueryResult<AdBreakdownResult> {
  if (!selectedChart) {
    selectedChart = model.modelData.config.selectedVisualization;
  }

  const queryClient = useQueryClient();
  const report = opts?.public
    ? queryClient.getQueryData<ContentItemByPublicKey>(getContentItemByPublicKeyQueryKey(model.id))
        ?.item
    : queryClient.getQueryData<ContentItem>(getContentItemQueryKey(model.id));

  const hash = useMemo<number>(
    () => getAdBreakdownResultQueryHash(model.modelData, selectedChart),
    [model.modelData, selectedChart]
  );
  const lastHash = useMemo<number | undefined>(
    () => report?.specs && getAdBreakdownResultQueryHash(report?.specs, selectedChart),
    [report?.specs, selectedChart]
  );
  const lastUpdatedAt = useRef<number | undefined>(report?.updatedAt);
  const isWaitingForReportUpdate = lastHash !== hash && lastUpdatedAt.current === report?.updatedAt;

  const enabled = opts?.enabled !== false && Boolean(report?.specs) && !isWaitingForReportUpdate;

  const queryKey =
    model?.modelData &&
    getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash);

  const query = useQuery<
    AdBreakdownResult,
    DefaultError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled,
    queryKey,
    queryFn: ({ queryKey }) => request(queryKey[1], queryKey[2]),
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });
  const lastData = useRef(query.data);

  useEffect(() => {
    lastUpdatedAt.current = report?.updatedAt;
  }, [report?.updatedAt]);

  useEffect(() => {
    if (query.data) {
      lastData.current = query.data;
    }
  }, [query.data]);

  useQueryResultPusher(query.data?.workflowId, enabled ? queryKey : undefined);

  return {
    ...query,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined)
  } as UseQueryResult<AdBreakdownResult>;
}
