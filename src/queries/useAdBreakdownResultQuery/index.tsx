import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useRef } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { getAdBreakdownResultQueryHash } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryHash';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import {
  AdBreakdownResultQueryKey,
  PaginationConfig,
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
    pagination?: PaginationConfig;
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

  const requestData = useMemo(
    () => model.compileDynamicResultRequestBody(selectedChart, opts?.pagination),
    [
      getAdBreakdownResultQueryHash(model.modelData),
      selectedChart,
      opts?.pagination?.pageNumber,
      opts?.pagination?.pageSize
    ]
  );

  const enabled = opts?.enabled !== false && Boolean(report?.specs);

  const getQueryKey = opts?.public
    ? getAdBreakdownResultQueryKeyByPublicKey
    : getAdBreakdownResultQueryKey;

  const queryKey = useMemo(
    () => model?.modelData && getQueryKey(model.id, selectedChart, opts?.pagination, requestData),
    [
      model.id,
      model.modelData,
      selectedChart,
      requestData,
      opts?.pagination?.pageNumber,
      opts?.pagination?.pageSize
    ]
  );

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
          queryKey[5]
            ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])
            : getAdBreakdownResultQueryUrl(queryKey[1], queryKey[2]),
          queryKey[4],
          { signal }
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return res;
        }),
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
