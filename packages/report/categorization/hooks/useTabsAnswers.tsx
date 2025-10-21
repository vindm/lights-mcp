import { UseQueryOptions, UseQueryResult, useQueries } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import type { AdBreakdownResultQueryKey } from '#/packages/answer/queries/useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import { compileSegmentRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/complieSegmentRequestParams';
import { AdBreakdownModel } from '#/packages/model/types/AdBreakdownModel';
import { ChartType } from '#/packages/model/types/ChartType';
import httpClient from '#/src/libs/api/backendHttpClient';

export const useTabsAnswers = ({
  model,
  isPublic
}: {
  model: AdBreakdownModel;
  isPublic: boolean;
}) => {
  const segments = model.modelData.segments || [];

  const queries: UseQueryOptions<
    number,
    AxiosError<unknown, unknown>,
    number,
    AdBreakdownResultQueryKey
  >[] = segments.map((segment) => {
    const segmentModelData = compileSegmentRequestParams({ segment, modelData: model.modelData });

    const requestData = compileRequestParams(segmentModelData, ChartType.TABLE);

    return {
      queryKey: ['pagination-meta', model.id, requestData, isPublic, segment.filters],
      queryFn: ({
        queryKey,
        signal
      }: {
        queryKey: AdBreakdownResultQueryKey;
        signal?: AbortSignal;
      }) =>
        httpClient
          .post(
            queryKey[3]
              ? `/content-item/public-key/${queryKey[1]}/pagination-meta`
              : `/content-item/pagination-meta`,
            queryKey[2],
            { signal }
          )
          .then((res) => {
            if (res?.status === 'NOT_SET') {
              throw new Error('Report is not ready');
            }

            return res.count;
          }),
      retry: 5,
      refetchInterval: 300000,
      keepPreviousData: true
    };
  });

  const tabsAnswers = useQueries({ queries }) as UseQueryResult<
    number | undefined,
    AxiosError<unknown, unknown>
  >[];

  const tabsData = tabsAnswers.map((q) => q.data);
  const isLoadingAny = tabsAnswers.some((q) => q.isLoading || q.isInitialLoading);
  const isFetchingAny = tabsAnswers.some((q) => q.isFetching);
  const isErrorAny = tabsAnswers.some((q) => q.isError);
  const errors = tabsAnswers.map((q) => q.error).filter(Boolean) as AxiosError<unknown, unknown>[];

  return { tabsAnswers, tabsData, isLoadingAny, isFetchingAny, isErrorAny, errors };
};
