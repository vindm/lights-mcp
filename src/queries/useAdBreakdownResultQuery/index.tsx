import { useEffect, useMemo, useRef } from 'react';
import { AxiosError } from 'axios';
import { useQuery, useQueryClient, UseQueryResult } from '@tanstack/react-query';
import httpClient from '#/src/api/backendHttpClient';
import { Breakdown } from '#/src/types/Breakdown';
import { ChartType } from '#/src/types/ChartType';
import type { AdBreakdownModel } from '#/src/types/AdBreakdownModel';
import type { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import type { ContentItem, ContentItemByPublicKey } from '#/src/types/ContentItem';
import { getContentItemQueryKey } from '#/src/queries/useContentItemQuery';
import { getContentItemByPublicKeyQueryKey } from '#/src/queries/useContentItemByPublicKeyQuery';
import { useQueryResultPusher } from './useQueryResultPusher';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryKeyByPublicKey } from './getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrlByPublicKey } from './getAdBreakdownResultQueryUrlByPublicKey';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';

const getRequestBody = (model: AdBreakdownModel, selectedChart: ChartType) => {
  return {
    fields:
      selectedChart === ChartType.TABLE
        ? model.modelData.columns
        : model.modelData.visualizations[selectedChart].columns,
    sort: model.modelData.config.sort,
    period: model.modelData.config.period,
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
  const isWaitingForReportUpdate = lastHash !== hash && lastUpdatedAt.current === report?.updatedAt;

  // @fixme
  const needToWaitForReportUpdate = model.modelData.config.breakdown !== Breakdown.AD_ID;
  const requestData = needToWaitForReportUpdate ? null : getRequestBody(model, selectedChart);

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
    queryFn: ({ queryKey }) =>
      (queryKey[4]
        ? httpClient.post(
            queryKey[5]
              ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])
              : getAdBreakdownResultQueryUrl(queryKey[1], queryKey[2]),
            queryKey[4]
          )
        : httpClient.get(
            queryKey[5]
              ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], queryKey[2])
              : getAdBreakdownResultQueryUrl(queryKey[1], queryKey[2])
          )
      ).then((res) => {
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
