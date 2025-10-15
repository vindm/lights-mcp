'use client';

import { useCallback } from 'react';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useAnalytics } from '#/packages/analytics';
import { useCreateAdAccountsMutation } from '#/packages/workspace/queries/useCreateAdAccountsMutation';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { ExchangeRatesResponse } from '#/src/app/api/convert/route';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { fetchPreviousMonthSpend } from './utils/fetchPreviousMonthSpend';

const SPEND_THRESHOLD = 1000;

// Map previous month's spend (in USD) to plan value
const getPlanValue = (spendUSD?: number | null): number => {
  const s = typeof spendUSD === 'number' && isFinite(spendUSD) ? spendUSD : 0;
  if (s < 25000) return 49 / 2; // $0 - <$25
  if (s < 100000) return 99 / 2; // $25 - <$100
  if (s < 150000) return 149 / 2; // $100 - <$150
  if (s < 200000) return 199 / 2; // $150 - <$200
  if (s < 250000) return 249 / 2; // $200 - <$250
  if (s < 350000) return 349 / 2; // $250 - <$350
  if (s < 500000) return 499 / 2; // $350 - <$500
  return 799 / 2; // $500+
};

export const useDataSourcesSync = ({
  setSyncStartedModal
}: {
  setSyncStartedModal: (show: boolean) => void;
}) => {
  const connectedAccounts = useWorkspace()[0]?.adsAccount;
  const syncAdAccount = useCreateAdAccountsMutation();
  const analytics = useAnalytics();

  const handleSubmit = useCallback(
    async (adAccounts: WorkspaceAdAccountRequest[]) => {
      if (adAccounts?.length) {
        await syncAdAccount.mutateAsync(adAccounts);

        const metaQualifiedAccounts = adAccounts
          .filter((adAccount) => adAccount.type === Platform.META)
          .map(async (adAccount) => {
            let previousMonthSpend = null;

            try {
              previousMonthSpend = await fetchPreviousMonthSpend(adAccount.accountId);
            } catch (error) {
              console.error(`Failed to fetch spend for account ${adAccount.accountId}`, error);
            }

            return { ...adAccount, previousMonthSpend };
          });

        const values = await Promise.all(metaQualifiedAccounts);

        let convertedValues: ExchangeRatesResponse['conversion_rates'] = {};

        try {
          convertedValues = await httpClient.post<ExchangeRatesResponse['conversion_rates']>(
            '/convert',
            {
              values: values.map((value) => ({
                currency: value.currency,
                amount: value.previousMonthSpend,
                id: value.accountId
              }))
            }
          );
        } catch (error) {
          console.error('Failed to convert values', error);
        }

        adAccounts.forEach((adAccount) => {
          const previousMonthSpend = convertedValues[adAccount.accountId];
          const qualified = previousMonthSpend >= SPEND_THRESHOLD;

          analytics.track('adAccount.create', {
            type: adAccount.type,
            previousMonthSpend,
            qualified,
            currency: 'USD',
            value: getPlanValue(previousMonthSpend)
          });

          if (previousMonthSpend && qualified) {
            analytics.track('adAccount.create.qualified', {
              type: adAccount.type,
              id: adAccount.accountId,
              previousMonthSpend
            });
          }
        });

        if (connectedAccounts?.length === 0) {
          setSyncStartedModal(true);
        }
      }
    },
    [syncAdAccount, connectedAccounts?.length, analytics, setSyncStartedModal]
  );

  return { handleSubmit };
};
