import { useEffect, useMemo, useRef, useState } from 'react';
import { keepPreviousData, useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { ContentItem } from '#/src/types/ContentItem';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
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
    selectedChart = model.modelData.selectedChartType;
  }

  const hash = useMemo(
    () => getAdBreakdownResultQueryHash(model.modelData, selectedChart),
    [model.modelData, selectedChart]
  );
  const lashHash = useRef(hash);
  const [queryKey, setQueryKey] = useState(
    model?.modelData
      ? getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash)
      : []
  );

  const query = useQuery<AdBreakdownResult>({
    queryKey,
    queryFn: ({ queryKey }) =>
      httpClient.get(
        getAdBreakdownResultQueryUrl(queryKey[1] as ContentItem['id'], queryKey[2] as ChartType)
      ),
    enabled: opts?.enabled !== false && Boolean(queryKey),
    placeholderData: opts?.keepPreviousData ? keepPreviousData : undefined,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const queryClient = useQueryClient();
  const isContentItemMutating =
    queryClient.isMutating({
      mutationKey: getUpdateContentItemSpecsMutationQueryKey(model.id)
    }) > 0;

  const [loading, setLoading] = useState(isContentItemMutating || query.isLoading);

  useEffect(() => {
    setLoading(isContentItemMutating || query.isLoading);
  }, [query.isLoading, isContentItemMutating]);

  useEffect(() => {
    const queryKey = model?.modelData
      ? getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash)
      : [];

    setQueryKey(queryKey);
  }, [model?.updatedAt]);

  useQueryResultPusher((query.data as AdBreakdownResult)?.workflowId, queryKey);

  return {
    ...query,
    isLoading: loading
  } as UseQueryResult<AdBreakdownResult>;
}
