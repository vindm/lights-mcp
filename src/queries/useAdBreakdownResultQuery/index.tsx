import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import isEqual from 'lodash.isequal';
import { useEffect, useMemo, useRef, useState } from 'react';
import { objectHash } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { useContentItemByPublicKeyQuery } from '#/src/queries/useContentItemByPublicKeyQuery';
import { useContentItemQuery } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel, AdBreakdownSpecsFilter } from '#/src/types/AdBreakdownModel';
import { DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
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
): UseQueryResult<AdBreakdownResult> & { isWaiting: boolean } {
  const { id, modelData } = model;
  const { breakdown, selectedVisualization } = modelData.config;

  if (!selectedChart) {
    selectedChart = selectedVisualization;
  }

  const hasModalData = Boolean(modelData);

  const { data: internalReport } = useContentItemQuery(opts?.public ? null : id);
  const { data: publicReport } = useContentItemByPublicKeyQuery(opts?.public ? id : null);
  const report = internalReport || publicReport?.item;

  const lastFilters = useRef<AdBreakdownSpecsFilter | undefined>(report?.specs?.config?.filters);
  const lastUpdatedAt = useRef<number | undefined>(report?.updatedAt);

  const isFiltersChanged = useMemo(
    () => opts?.enabled && !isEqual(modelData.config.filters, lastFilters.current),
    [opts?.enabled, modelData.config.filters, lastFilters.current]
  );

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

  const requestDataHash = useMemo(
    () =>
      objectHash({
        ...(requestData || {}),
        config: {
          ...(requestData?.config || {}),
          filters: [...(lastFilters.current || []), ...(requestData?.config?.filters || [])]
        }
      }),
    [requestData, lastFilters.current]
  );

  const queryKey = useMemo(() => {
    return opts?.public
      ? getAdBreakdownResultQueryKeyByPublicKey(id, requestData, requestDataHash)
      : getAdBreakdownResultQueryKey(id, requestData, requestDataHash);
  }, [opts?.public, id, requestData, requestDataHash]);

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
    refetchInterval: opts?.refetchInterval || 300000,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });

  const lastData = useRef(query.data);

  const [filtersApplying, setFiltersApplying] = useState(false);

  useEffect(() => {
    lastUpdatedAt.current = report?.updatedAt;
    if (opts?.enabled !== false && !isEqual(lastFilters.current, report?.specs?.config?.filters)) {
      setFiltersApplying(true);
      lastFilters.current = report?.specs?.config?.filters;
    }
  }, [report?.updatedAt]);

  useEffect(() => {
    if (query.data) {
      lastData.current = query.data;
      setFiltersApplying(false);
    }
  }, [query.data]);

  useQueryResultPusher(query.data?.workflowId, enabled ? queryKey : undefined);

  // console.log(selectedChart, {
  //   enabled,
  //   isWaiting: Boolean(needToWaitForReportUpdate && (isWaitingForReportUpdate || filtersApplying)),
  //   filtersApplying,
  //   isLoading: query.isLoading
  // });

  return {
    ...query,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined),
    isWaiting: Boolean(needToWaitForReportUpdate && (isWaitingForReportUpdate || filtersApplying))
  };
}
