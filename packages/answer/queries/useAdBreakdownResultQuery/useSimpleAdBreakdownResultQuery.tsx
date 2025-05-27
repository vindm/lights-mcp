import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useRef } from 'react';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  DynamicAdBreakdownSpecs
} from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import { normalizeResponse } from '#/packages/model-field/utils/normalizeResponse';
import httpClient from '#/src/libs/api/backendHttpClient';

export function useSimpleAdBreakdownResultQuery(
  id: AdBreakdownModel['id'],
  modelData: AdBreakdownSpecs,
  selectedChart: ChartType = modelData?.config?.selectedVisualization,
  opts?: {
    enabled?: boolean;
    public?: boolean;
    keepPreviousData?: boolean;
    refetchInterval?: number;
    refetchOnWindowFocus?: boolean;
    keepEmpty?: boolean;
  }
): UseQueryResult<AdBreakdownResult | undefined, AxiosError<unknown, any>> {
  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(
    () => compileRequestParams(modelData || {}, selectedChart),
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
            ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], selectedChart)
            : getAdBreakdownResultQueryUrl(queryKey[1], selectedChart),
          queryKey[2],
          { signal }
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return normalizeResponse(res, {
            breakdowns: modelData.config.breakdowns,
            keepEmpty: opts?.keepEmpty
          });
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
