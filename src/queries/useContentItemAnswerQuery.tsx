import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/api/backendHttpClient';
import { AdBreakdownResultQueryKey } from './useAdBreakdownResultQuery/getAdBreakdownResultQueryKey';
import { getAdBreakdownResultQueryUrl } from './useAdBreakdownResultQuery/getAdBreakdownResultQueryUrl';
import { getAdBreakdownResultQueryUrlByPublicKey } from './useAdBreakdownResultQuery/getAdBreakdownResultQueryUrlByPublicKey';
import { AdBreakdownResult } from '../types/AdBreakdownResult';

export type UseContentItemAnswerQueryOptions = {
  enabled?: boolean;
  queryKey: AdBreakdownResultQueryKey;
  refetchInterval?: number;
  refetchOnWindowFocus?: boolean;
};

export const useContentItemAnswerQuery = (opts: UseContentItemAnswerQueryOptions) => {
  const { enabled, queryKey } = opts;

  return useQuery<AdBreakdownResult, AxiosError, AdBreakdownResult, AdBreakdownResultQueryKey>({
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
    retry: 5,
    refetchInterval: opts?.refetchInterval || 300000,
    refetchOnWindowFocus: opts?.refetchOnWindowFocus
  });
};
