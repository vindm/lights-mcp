import { UseQueryResult, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { format } from 'date-fns';
import { useEffect, useMemo, useRef } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from './getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from './getAdBreakdownResultQueryUrlByPublicKey';
import { useQueryResultPusher } from './useQueryResultPusher';

const getStaticResultRequestBody = () => {
  return {
    currentDate: format(Date.now(), 'yyyy-MM-dd')
  };
};

const getDynamicResultRequestBody = (model: AdBreakdownModel, selectedChart: ChartType) => {
  return {
    fields:
      selectedChart === ChartType.TABLE
        ? model.modelData.columns
        : model.modelData.visualizations[selectedChart].columns,
    sort: model.modelData.config.sort,
    period: model.modelData.config.period,
    selectedRows: selectedChart === ChartType.TABLE ? null : model.modelData.config.selectedRows,
    currentDate: format(Date.now(), 'yyyy-MM-dd'),
    timeRangeType: model.modelData.config.timeRangeType,
    visualization: model.modelData.visualizations[selectedChart],
    filterConditions: model.modelData.config.filters.map((filter) => filter.conditions).flat()
  };
};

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
  const isWaitingForReportUpdate =
    !opts?.public && lastHash !== hash && lastUpdatedAt.current === report?.updatedAt;

  // @fixme
  const needToWaitForReportUpdate = model.modelData.config.breakdown !== Breakdown.AD_ID;
  const requestData = useMemo(() => {
    return !opts?.public && needToWaitForReportUpdate
      ? getStaticResultRequestBody()
      : getDynamicResultRequestBody(model, selectedChart);
  }, [opts?.public, needToWaitForReportUpdate, model, selectedChart]);

  const enabled =
    opts?.enabled !== false &&
    Boolean(report?.specs) &&
    !(needToWaitForReportUpdate && isWaitingForReportUpdate);

  const getQueryKey = opts?.public
    ? getAdBreakdownResultQueryKeyByPublicKey
    : getAdBreakdownResultQueryKey;

  const queryKey = useMemo(
    () =>
      model?.modelData && getQueryKey(model.id, model.modelData, selectedChart, hash, requestData),
    [model.id, model.modelData, selectedChart, hash, requestData]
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
