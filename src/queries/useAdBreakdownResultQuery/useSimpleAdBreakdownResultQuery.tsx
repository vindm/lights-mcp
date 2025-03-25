import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useEffect, useMemo, useRef } from 'react';
import { normalizeResponse } from '#/packages/model-field/utils/normalizeResponse';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  DynamicAdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';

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
