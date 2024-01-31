import { useEffect, useMemo, useRef, useState } from 'react';
import { useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import { getUpdateContentItemSpecsMutationQueryKey } from '#/src/queries/useContentItemMutation';
import httpClient from '#/src/api/backendHttpClient';
import { useQueryResultPusher } from './useQueryResultPusher';
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import {
  getAdBreakdownResultQueryHash,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';

export function useAdBreakdownResultQuery(
  model: AdBreakdownModel,
  selectedChart: ChartType,
  opts?: {
    enabled?: boolean;
    keepPreviousData?: boolean;
    refetchOnWindowFocus?: boolean;
  }
): UseQueryResult<AdBreakdownResult> {
  if (!selectedChart) {
    selectedChart = model.modelData.config.selectedVisualization;
  }

  const hash = useMemo(
    () => getAdBreakdownResultQueryHash(model.modelData, selectedChart),
    [model.modelData, selectedChart]
  );

  const [queryKey, setQueryKey] = useState(
    model?.modelData
      ? getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash)
      : []
  );

  const queryClient = useQueryClient();
  const report = queryClient.getQueryData<ContentItem>(getContentItemQueryKey(model.id));
  const isContentItemMutating =
    queryClient.isMutating({
      mutationKey: getUpdateContentItemSpecsMutationQueryKey(model.id)
    }) > 0;

  const query = useQuery<AdBreakdownResult>({
    queryKey,
    queryFn: ({ queryKey }) =>
      httpClient
        .get(
          getAdBreakdownResultQueryUrl(queryKey[1] as ContentItem['id'], queryKey[2] as ChartType)
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return res;
        }),
    enabled: opts?.enabled !== false && Boolean(queryKey) && Boolean(report?.specs),
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const lastHash = useRef(hash);
  const lastData = useRef(query.data);
  const lastUpdatedAt = useRef(report?.updatedAt);
  const [loading, setLoading] = useState(
    query.isLoading || (lastHash.current !== hash && isContentItemMutating)
  );

  useEffect(() => {
    if (query.isLoading || (lastHash.current !== hash && isContentItemMutating)) {
      setLoading(true);
    }
  }, [isContentItemMutating, query.isLoading]);

  useEffect(() => {
    if (query.data) {
      lastHash.current = hash;
      lastData.current = query.data;
      setLoading(false);
    }
  }, [query.data]);

  useEffect(() => {
    const queryKey = model?.modelData
      ? getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash)
      : [];

    setQueryKey(queryKey);
  }, [report?.updatedAt]);

  useQueryResultPusher((query.data as AdBreakdownResult)?.workflowId, queryKey);

  return {
    ...query,
    // isLoading: loading,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined)
  } as UseQueryResult<AdBreakdownResult>;
}
