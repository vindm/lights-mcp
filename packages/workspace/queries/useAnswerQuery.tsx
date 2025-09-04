import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useMemo } from 'react';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownSpecsPeriod,
  DynamicAdBreakdownSpecs,
  TimeBucket
} from '#/packages/model/types/AdBreakdownModel';
import { CUSTOM_LAST_UNIT } from '#/packages/model/types/CustomLastUnitType';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import httpClient from '#/src/libs/api/backendHttpClient';

export const useAnswerQuery = ({
  adsAccountIds,
  timeRangeType,
  timeBucket,
  metrics,
  sort: initialSort,
  customLast,
  customSince,
  period,
  convertToCurrency
}: {
  adsAccountIds?: string[];
  timeRangeType?: TIME_RANGE_TYPE;
  timeBucket?: TimeBucket;
  metrics: string[];
  sort?: {
    propertyName: string;
    direction: 'ASC' | 'DESC';
  }[];
  customLast?: { n: number; unit: CUSTOM_LAST_UNIT } | null;
  customSince?: { start: string } | null;
  period?: AdBreakdownSpecsPeriod | null;
  convertToCurrency?: string;
}) => {
  const requestData = useMemo<DynamicAdBreakdownSpecs>(() => {
    const sort = initialSort || [
      {
        propertyName: 'spend',
        direction: 'DESC'
      }
    ];

    return compileRequestParams({
      columns: [
        ...((metrics || [])?.map((metric) => ({ propertyName: metric })) || []),
        {
          propertyName: 'dateStart',
          timeBucket
        }
      ],
      pagination: {
        pageSize: 10000
      },
      config: {
        adsAccountIds,
        sort,
        timeRangeType,
        customLast,
        customSince,
        period,
        convertToCurrency: convertToCurrency || 'USD'
      }
    });
  }, [
    initialSort,
    metrics,
    timeBucket,
    adsAccountIds,
    timeRangeType,
    customLast,
    customSince,
    period,
    convertToCurrency
  ]);

  const query = useQuery<
    AdBreakdownResult,
    AxiosError,
    AdBreakdownResult,
    [string, DynamicAdBreakdownSpecs]
  >({
    queryKey: ['/content-item/answer/line', requestData],
    queryFn: ({ queryKey, signal }) => httpClient.post(queryKey[0], queryKey[1], { signal }),
    retry: 5,
    refetchInterval: 300000,
    enabled: !!adsAccountIds?.length && !!metrics?.length
  });

  return query;
};
