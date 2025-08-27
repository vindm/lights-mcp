import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import httpClient from '#/src/libs/api/backendHttpClient';
import {
  type UpliftDimension,
  type UpliftMetric,
  isValidUpliftDimension,
  isValidUpliftMetric
} from '../constants';

export type UpliftScoresRequest = {
  adsAccountId: string;
  metric: UpliftMetric;
  dimension: UpliftDimension;
  filters: unknown[];
  currentDate: string;
  timeRange: string;
};

export const getUpliftQueryKey = (params: UpliftScoresRequest) =>
  ['uplift-scores', params] as const;

export const getUpliftQueryUrl = () => `/uplift-scores` as const;

type UpliftScoresWaiting = {
  hash: string;
  status: 'WAITING_RESULTS';
  results: null;
};

type UpliftScoreEntry = {
  name: string;
  score: number;
  confidence_lower: number;
  confidence_upper: number;
  confidence?: string;
  ad_examples?: string[];
};

export type UpliftScoresDoneSuccess = {
  hash: string;
  status: 'DONE';
  results: {
    status: 'CORRECT';
    dimension: string;
    metric: string;
    scores: UpliftScoreEntry[];
    impact_score: number;
    summary?: {
      headline: string;
      bulletpoints: string[];
    };
    num_entries?: number;
    error_message?: null;
  };
};

type UpliftScoresDoneError = {
  hash: string;
  status: 'DONE';
  results: {
    status: 'INTERNAL_ERROR';
    dimension: string;
    metric: string;
    scores: [];
    impact_score: number;
    summary: null;
    num_entries: null;
    error_message: string;
  };
};

export type UpliftScoresResponse =
  | UpliftScoresWaiting
  | UpliftScoresDoneSuccess
  | UpliftScoresDoneError;

export function useUpliftQuery(params: UpliftScoresRequest) {
  return useQuery<
    UpliftScoresResponse,
    AxiosError,
    UpliftScoresResponse,
    readonly [string, UpliftScoresRequest]
  >({
    queryKey: getUpliftQueryKey(params),
    queryFn: ({ queryKey, signal }) =>
      httpClient.post(getUpliftQueryUrl(), queryKey[1], { signal }),
    enabled: Boolean(
      params?.adsAccountId &&
        params?.metric &&
        isValidUpliftMetric(params.metric) &&
        params?.dimension &&
        isValidUpliftDimension(params.dimension) &&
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
