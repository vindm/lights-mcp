import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useMemo } from 'react';
import httpClient from '#/src/api/backendHttpClient';
import { compileRequestParams } from '#/src/hooks/AdBreakdownModel/utils/compileRequestParams';
import { AdBreakdownSpecsPeriod, DynamicAdBreakdownSpecs } from '#/src/types/AdBreakdownModel';
import { AdBreakdownResult } from '#/src/types/AdBreakdownResult';
import { TIME_RANGE_TYPE } from '#/src/types/TimeRangeType';

export const useAnswerQuery = ({
  adsAccountIds,
  enabled,
  timeRangeType,
  period
}: {
  adsAccountIds?: string[];
  enabled?: boolean;
  timeRangeType: TIME_RANGE_TYPE;
  period: AdBreakdownSpecsPeriod | null;
}) => {
  const requestData = useMemo<DynamicAdBreakdownSpecs>(
    () =>
      compileRequestParams({
        columns: [
          {
            propertyName: 'spend',
            name: null,
            timeBucket: null,
            aggregationType: null
          }
        ],
        config: {
          adsAccountIds,
          sort: [
            {
              propertyName: 'spend',
              direction: 'DESC'
            }
          ],
          period,
          timeRangeType
        }
      }),
    [adsAccountIds, period, timeRangeType]
  );

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    [string, DynamicAdBreakdownSpecs]
  >({
    queryKey: ['/content-item/answer', requestData],
    queryFn: ({ queryKey, signal }) => httpClient.post(queryKey[0], queryKey[1], { signal }),
    retry: 5,
    refetchInterval: 300000,
    enabled
  });

  return query;
};
