import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef } from 'react';
import { useWhyDidYouUpdate } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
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
): UseQueryResult<AdBreakdownResult> & { isWaiting: boolean } {
  const { id, modelData } = model;
  const { breakdown, selectedVisualization } = modelData.config;

  if (!selectedChart) {
    selectedChart = selectedVisualization;
  }

  const hasModalData = Boolean(modelData);

  const queryClient = useQueryClient();
  const report = opts?.public
    ? queryClient.getQueryData<ContentItemByPublicKey>(getContentItemByPublicKeyQueryKey(id))?.item
    : queryClient.getQueryData<ContentItem>(getContentItemQueryKey(id));

  const isFiltersChanged = useMemo(
    () => !isEqual(modelData.config.filters, report?.specs?.config?.filters),
    [modelData.config.filters, report?.specs?.config?.filters]
  );

  const lastUpdatedAt = useRef<number | undefined>(report?.updatedAt);
  const isWaitingForReportUpdate =
    !opts?.public && isFiltersChanged && lastUpdatedAt.current === report?.updatedAt;
  const needToWaitForReportUpdate = breakdown !== Breakdown.AD_ID;

  const enabled =
    hasModalData &&
    opts?.enabled !== false &&
    Boolean(report?.specs) &&
    !(needToWaitForReportUpdate && isWaitingForReportUpdate);

  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(() => {
    return !enabled ? null : compileRequestParams(modelData, selectedChart);
  }, [enabled, modelData, selectedChart]);

  const queryKey = useMemo(() => {
    return opts?.public
      ? getAdBreakdownResultQueryKeyByPublicKey(id, requestData)
      : getAdBreakdownResultQueryKey(id, requestData);
  }, [opts?.public, id, requestData]);

  useWhyDidYouUpdate(
    `useAdBreakdownResultQuery-${selectedChart}-${enabled ? 'enabled' : 'disabled'}`,
    {
      enabled,
      queryKey,
      requestData
    }
  );

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled,
    queryKey,
    queryFn: ({ queryKey, signal }) => {
      console.log(`useAdBreakdownResultQuery-${selectedChart}`, 'REQUEST');
      return httpClient
        .post(
          queryKey[3]
            ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1])
            : getAdBreakdownResultQueryUrl(queryKey[1]),
          queryKey[2],
          { signal }
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return res;
        });
    },
    refetchInterval: opts?.refetchInterval || 300000,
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
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined),
    isWaiting: Boolean(needToWaitForReportUpdate && isWaitingForReportUpdate)
  };
}
