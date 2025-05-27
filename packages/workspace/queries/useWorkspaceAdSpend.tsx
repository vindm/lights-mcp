import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useMemo } from 'react';
import { AdsAccount } from '#/packages/ads-account/types/AdsAccount';
import { AdBreakdownResult } from '#/packages/answer/types/AdBreakdownResult';
import { compileRequestParams } from '#/packages/model/hooks/AdBreakdownModel/utils/compileRequestParams';
import {
  AdBreakdownSpecsPeriod,
  DynamicAdBreakdownSpecs
} from '#/packages/model/types/AdBreakdownModel';
import { TIME_RANGE_TYPE } from '#/packages/model/types/TimeRangeType';
import { Breakdown } from '#/packages/model-field/types/Breakdown';
import { ExchangeRatesResponse } from '#/src/app/api/convert/route';
import httpClient from '#/src/libs/api/backendHttpClient';

export const useWorkspaceAdSpend = ({
  adsAccounts,
  enabled,
  timeRangeType,
  period
}: {
  adsAccounts?: AdsAccount[];
  enabled?: boolean;
  timeRangeType: TIME_RANGE_TYPE;
  period: AdBreakdownSpecsPeriod | null;
}) => {
  const adsAccountIds = adsAccounts?.map((adsAccount) => adsAccount.id);
  const requestData = useMemo<DynamicAdBreakdownSpecs>(
    () =>
      compileRequestParams({
        columns: [
          {
            propertyName: 'spend',
            name: null,
            timeBucket: null,
            aggregationType: null
          },
          {
            propertyName: 'accountId',
            name: null,
            timeBucket: null,
            aggregationType: null
          }
        ],
        config: {
          adsAccountIds,
          breakdown: Breakdown.AD_ACCOUNT_ID,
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

  const query = useQuery<number, AxiosError, number, [string, DynamicAdBreakdownSpecs]>({
    queryKey: ['/content-item/answer', requestData],
    queryFn: async ({ queryKey, signal }) => {
      const data = await httpClient.post<{ result: AdBreakdownResult['result'] }>(
        queryKey[0],
        queryKey[1],
        { signal }
      );

      return httpClient
        .post<ExchangeRatesResponse['conversion_rates']>('/convert', {
          values: data.result.map((value) => ({
            currency: adsAccounts?.find((adsAccount) => adsAccount.adsAccountId === value.accountId)
              ?.currency,
            amount: value.spend,
            id: value.accountId
          }))
        })
        .then((response) => {
          const sum = Object.values(response).reduce((prev, curr) => prev + curr, 0);

          return sum;
        });
    },
    retry: 5,
    refetchInterval: 300000,
    enabled
  });

  return query;
};
