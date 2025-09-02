import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/libs/api/backendHttpClient';

export type UpliftMetricsRequest = {
  adsAccountId: string;
};

export type UpliftMetricFilter = {
  propertyName: string;
  operator: string;
  value: number;
};

export type UpliftMetric = {
  name: string;
  propertyName: string;
  filters: UpliftMetricFilter[];
  optimisationDirection: string;
};

export const getUpliftMetricsQueryKey = (params: UpliftMetricsRequest) =>
  ['uplift-scores-metrics', params] as const;

export const getUpliftMetricsQueryUrl = () => `/uplift-scores/metrics` as const;

export function useUpliftMetricsQuery(params: UpliftMetricsRequest) {
  return useQuery<
    UpliftMetric[],
    AxiosError,
    UpliftMetric[],
    readonly [string, UpliftMetricsRequest]
  >({
    queryKey: getUpliftMetricsQueryKey(params),
    queryFn: ({ queryKey, signal }) =>
      httpClient.post(getUpliftMetricsQueryUrl(), queryKey[1], { signal }),
    enabled: Boolean(params?.adsAccountId),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
}
