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
import { getAdBreakdownResultQueryUrl } from './getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryHash } from './getAdBreakdownResultQueryHash';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from './getAdBreakdownResultQueryKey';
import { useQueryResultPusher } from './useQueryResultPusher';

const request = (uuid: ContentItem['id'], type: ChartType, requestData?: any) =>
  requestData
    ? httpClient.post(getAdBreakdownResultQueryUrl(uuid, type), requestData).then((res) => {
        if (res?.status === 'NOT_SET') {
          throw new Error('Report is not ready');
        }

        return res;
      })
    : httpClient.get(getAdBreakdownResultQueryUrl(uuid, type)).then((res) => {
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

  // @fixme
  const needToWaitForReportUpdate = model.modelData.config.breakdown !== Breakdown.AD_ID;
  const requestData = needToWaitForReportUpdate
    ? null
    : {
        fields:
          selectedChart === ChartType.TABLE
            ? model.modelData.columns
            : model.modelData.visualizations[selectedChart].columns,
        sort: model.modelData.config.sort,
        filterConditions: model.modelData.config.filters[0].conditions
      };

  const enabled =
    opts?.enabled !== false &&
    Boolean(report?.specs) &&
    !(needToWaitForReportUpdate && isWaitingForReportUpdate);

  const queryKey =
    model?.modelData &&
    getAdBreakdownResultQueryKey(model.id, model.modelData, selectedChart, hash, requestData);

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    AdBreakdownResultQueryKey
  >({
    enabled,
    queryKey,
    queryFn: ({ queryKey }) => request(queryKey[1], queryKey[2], queryKey[4]),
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
