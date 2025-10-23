import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/libs/api/backendHttpClient';
import { RawUpliftScoresResponse, UpliftScoresRequest, UpliftScoresResponse } from '../../types';

export type { UpliftScoresRequest };

export const getUpliftQueryKey = (params: UpliftScoresRequest) =>
  ['percentile-scores', params] as const;

export const getUpliftQueryUrl = () => `/percentile-scores` as const;

function normalizeUpliftResponse(rawResponse: RawUpliftScoresResponse): UpliftScoresResponse {
  const firstItem = rawResponse[0];

  if (!firstItem) {
    throw new Error('No data returned from API');
  }

  const scores = Object.entries(firstItem.scores).map(([name, data]) => ({
    name,
    score: data.score,
    groupSize: data.groupSize,
    impressions: data.impressions,
    spend: data.spend
  }));

  return {
    optimisationTarget: firstItem.optimisationTarget,
    dimension: firstItem.dimension,
    scores,
    impactScore: firstItem.impactScore
  };
}

export function useUpliftQuery(params: UpliftScoresRequest) {
  return useQuery<
    UpliftScoresResponse,
    AxiosError,
    UpliftScoresResponse,
    readonly [string, UpliftScoresRequest]
  >({
    queryKey: getUpliftQueryKey(params),
    queryFn: async ({ queryKey, signal }) => {
      const rawResponse: RawUpliftScoresResponse = await httpClient.post(
        getUpliftQueryUrl(),
        queryKey[1],
        { signal }
      );
      return normalizeUpliftResponse(rawResponse);
    },
    enabled: Boolean(
      params &&
        params.adsAccountId &&
        params.optimisationTarget &&
        params.registeredDimensions &&
        params.registeredDimensions.length > 0
    ),
    placeholderData: keepPreviousData,
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
