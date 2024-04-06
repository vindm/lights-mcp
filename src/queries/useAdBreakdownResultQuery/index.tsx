import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useRef } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from './getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from './getAdBreakdownResultQueryUrlByPublicKey';
import { useQueryResultPusher } from './useQueryResultPusher';

export function useAdBreakdownResultQuery(
  model: AdBreakdownModel,
  selectedChart: ChartType,
  opts?: {
    enabled?: boolean;
    public?: boolean;
    keepPreviousData?: boolean;
    refetchInterval?: number;
    refetchOnWindowFocus?: boolean;
  }
): UseQueryResult<AdBreakdownResult> {
  if (!selectedChart) {
    selectedChart = model.modelData?.config.selectedVisualization;
  }
  const hasModalData = Boolean(model.modelData);

  const queryClient = useQueryClient();
  const report = opts?.public
    ? queryClient.getQueryData<ContentItemByPublicKey>(getContentItemByPublicKeyQueryKey(model.id))
        ?.item
    : queryClient.getQueryData<ContentItem>(getContentItemQueryKey(model.id));

  const enabled = hasModalData && opts?.enabled !== false && Boolean(report?.specs);

  const hash =
    selectedChart === ChartType.TABLE ? model.tableConfigHash : model.visualizationConfigHash;

  const requestData = useMemo<DynamicAdBreakdownSpecs>(
    () => model.compileDynamicResultRequestBody(selectedChart, model.modelData),
    [hash, selectedChart]
  );

  const queryKey = useMemo(() => {
    return opts?.public
      ? getAdBreakdownResultQueryKeyByPublicKey(model.id, selectedChart, requestData, hash)
      : getAdBreakdownResultQueryKey(model.id, selectedChart, requestData, hash);
  }, [opts?.public, model.id, selectedChart, requestData, hash]);

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled,
    queryKey,
    queryFn: ({ queryKey, signal }) =>
      httpClient
        .post(
          queryKey[4]
            ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])
            : getAdBreakdownResultQueryUrl(queryKey[1], queryKey[2]),
          queryKey[3],
          { signal }
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return res;
        }),
    refetchInterval: opts?.refetchInterval || 60000,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const lastData = useRef(query.data);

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
