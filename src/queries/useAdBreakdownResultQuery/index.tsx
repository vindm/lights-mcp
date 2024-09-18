import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { objectHash } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { useIsWaitingForReportUpdate } from '#/src/queries/useAdBreakdownResultQuery/useIsWaitingForReportUpdate';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import { useContentItemQuery } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel, AdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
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
): UseQueryResult<AdBreakdownResult | undefined, AxiosError<unknown, any>> & {
  isWaiting: boolean;
  isNew: boolean;
} {
  const { id, modelData } = model;
  const { selectedVisualization } = modelData.config;

  if (!selectedChart) {
    selectedChart = selectedVisualization;
  }

  const hasModalData = Boolean(modelData);

  const { data: internalReport } = useContentItemQuery(opts?.public ? undefined : id);
  const { data: publicReport } = useContentItemByPublicKeyQuery(opts?.public ? id : undefined);
  const report = internalReport || publicReport?.item;

  const [isFiltersApplying, setIsFiltersApplying] = useState(false);

  const { needToWaitForReportUpdate, isWaitingForReportUpdate } = useIsWaitingForReportUpdate({
    report,
    modelData,
    enabled: Boolean(opts?.enabled),
    isPublic: Boolean(opts?.public),
    onFiltersChange: useCallback(() => {
      setIsFiltersApplying(true);
    }, [])
  });

  const enabled =
    hasModalData &&
    opts?.enabled !== false &&
    Boolean(report?.specs) &&
    !(needToWaitForReportUpdate && isWaitingForReportUpdate);

  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(
    () => (enabled ? compileRequestParams(modelData, selectedChart) : null),
    [enabled, modelData, selectedChart]
  );

  const queryKey = useMemo(() => {
    const reportFiltersHash = String(objectHash(report?.specs?.config?.filters));

    return opts?.public
      ? getAdBreakdownResultQueryKeyByPublicKey(id, requestData, reportFiltersHash)
      : getAdBreakdownResultQueryKey(id, requestData, reportFiltersHash);
  }, [opts?.public, id, requestData, report?.specs?.config?.filters]);

  // TODO: use useContentItemAnswerQuery before pushing to production
  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled,
    queryKey,
    queryFn: ({ queryKey, signal }) => {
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
    retry: 5,
    refetchInterval: opts?.refetchInterval || 300000,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const lastData = useRef(query.data);

  useEffect(() => {
    if (query.data) {
      lastData.current = query.data;
      setIsFiltersApplying(false);
    }
  }, [query.data]);

  useQueryResultPusher(query.data?.workflowId, enabled ? queryKey : undefined);

  // @ts-expect-error - isLoadingError type mismatch
  return {
    ...query,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined),
    isNew: !report?.specs,
    isWaiting: Boolean(needToWaitForReportUpdate && (isWaitingForReportUpdate || isFiltersApplying))
  };
}

export function useSimpleAdBreakdownResultQuery(
  id: AdBreakdownModel['id'],
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData.config.selectedVisualization,
  opts?: {
    enabled?: boolean;
    public?: boolean;
    keepPreviousData?: boolean;
    refetchInterval?: number;
    refetchOnWindowFocus?: boolean;
  }
): UseQueryResult<AdBreakdownResult | undefined, AxiosError<unknown, any>> & {
  isWaiting: boolean;
  isNew: boolean;
} {
  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(
    () => compileRequestParams(modelData, selectedChart),
    [modelData, selectedChart]
  );

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled: Boolean(modelData) && opts?.enabled !== false,
    queryKey: opts?.public
      ? getAdBreakdownResultQueryKeyByPublicKey(id, requestData)
      : getAdBreakdownResultQueryKey(id, requestData),
    queryFn: ({ queryKey, signal }) => {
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
    retry: 5,
    refetchInterval: opts?.refetchInterval || 300000,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const lastData = useRef(query.data);

  useEffect(() => {
    if (query.data) {
      lastData.current = query.data;
    }
  }, [query.data]);

  // @ts-expect-error - isLoadingError type mismatch
  return {
    ...query,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined)
  };
}
