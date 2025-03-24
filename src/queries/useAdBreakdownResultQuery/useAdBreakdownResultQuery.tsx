import { UseQueryResult, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useContentItemByPublicKeyQuery } from '#/packages/content-item/queries/useContentItemByPublicKeyQuery';
import { useContentItemQuery } from '#/packages/content-item/queries/useContentItemQuery';
import { normalizeResponse } from '#/packages/model-field/utils/normalizeResponse';
import { objectHash } from '#/packages/ui';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownResultQueryKey,
  getAdBreakdownResultQueryKey
} from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryKeyByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKeyByPublicKey';
import { getAdBreakdownResultQueryUrl } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from '#/src/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import { useIsWaitingForReportUpdate } from '#/src/queries/useAdBreakdownResultQuery/useIsWaitingForReportUpdate';
import {
  AdBreakdownModel,
  AdBreakdownSpecs,
  DynamicAdBreakdownSpecs
} from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { ChartType } from '#/src/types/ChartType';
import { useCustomModelFieldsMutating } from './useCustomModelFieldsMutating';

export const useAdBreakdownQueryKey = (props: {
  id: string;
  specs?: AdBreakdownSpecs;
  isPublic?: boolean;
  selectedChart?: ChartType;
}) => {
  const { id, specs, selectedChart = specs?.config.selectedVisualization, isPublic } = props;

  const requestData = useMemo<DynamicAdBreakdownSpecs | null>(
    () => compileRequestParams(specs || {}, selectedChart),
    [specs, selectedChart]
  );

  const { data: report } = useContentItemQuery(isPublic ? undefined : id);

  const queryKey = useMemo(() => {
    const reportFiltersHash = String(objectHash(report?.specs?.config?.filters));

    return isPublic
      ? getAdBreakdownResultQueryKeyByPublicKey(id, requestData, reportFiltersHash)
      : getAdBreakdownResultQueryKey(id, requestData, reportFiltersHash);
  }, [id, isPublic, requestData, report?.specs?.config?.filters]);

  return queryKey;
};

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
  const { id, modelData, adsAccounts } = model;
  const { selectedVisualization } = modelData?.config || {};
  const finalSelectedChart = selectedChart || selectedVisualization;
  const hasModalData = Boolean(modelData);

  const { data: internalReport } = useContentItemQuery(opts?.public ? undefined : id);
  const { data: publicReport } = useContentItemByPublicKeyQuery(opts?.public ? id : undefined);
  const report = internalReport || publicReport?.item;

  const isCustomDimensionsUpdating = useCustomModelFieldsMutating({
    model
  });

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

  const queryKey = useAdBreakdownQueryKey({
    id,
    specs: model.modelData,
    selectedChart: finalSelectedChart,
    isPublic: opts?.public
  });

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
            ? getAdBreakdownResultQueryUrlByPublicKey(queryKey[1], finalSelectedChart)
            : getAdBreakdownResultQueryUrl(queryKey[1], finalSelectedChart),
          queryKey[2],
          { signal }
        )
        .then((res) => {
          if (res?.status === 'NOT_SET') {
            throw new Error('Report is not ready');
          }

          return normalizeResponse(res, {
            adsAccounts,
            breakdowns: modelData.config.breakdowns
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
      setIsFiltersApplying(false);
    }
  }, [query.data]);

  // @ts-expect-error - isLoadingError type mismatch
  return {
    ...query,
    data: query.data || (opts?.keepPreviousData ? lastData.current : undefined),
    isNew: !report?.specs,
    isWaiting:
      Boolean(needToWaitForReportUpdate && (isWaitingForReportUpdate || isFiltersApplying)) ||
      isCustomDimensionsUpdating
  };
}
