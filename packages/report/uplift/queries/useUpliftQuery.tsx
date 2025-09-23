import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/libs/api/backendHttpClient';
import {
  RawUpliftScoresResponse,
  UpliftScoresDoneSuccess,
  UpliftScoresRequest,
  UpliftScoresResponse
} from '../../types';

export const getUpliftQueryKey = (params: UpliftScoresRequest) =>
  ['uplift-scores', params] as const;

export const getUpliftQueryUrl = () => `/uplift-scores` as const;

function normalizeUpliftResponse(rawResponse: RawUpliftScoresResponse): UpliftScoresResponse {
  if (rawResponse.status === 'DONE') {
    return {
      ...rawResponse,
      results: {
        ...rawResponse.results,
        scores: rawResponse.results.scores.map((rawEntry) => ({
          ...rawEntry,
          ad_examples: rawEntry.ad_examples?.map((rawAdExample) => ({
            adId: rawAdExample.adid,
            adName: rawAdExample.adname,
            thumbnailUrl: rawAdExample.thumbnailurl
          }))
        }))
      }
    } as UpliftScoresDoneSuccess;
  }

  return rawResponse;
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
      params?.adsAccountId &&
        params?.metric &&
        params?.dimension &&
        params?.currentDate &&
        params?.timeRange
    ),
    placeholderData: keepPreviousData,
    refetchInterval: (data) => {
      const status = data?.state?.data?.status;

      if (status === 'WAITING_RESULTS') {
        return 5000;
      }

      return false;
    },
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
