'use client';

import { useCallback } from 'react';
import userflow from 'userflow.js';
import { Platform } from '#/packages/ads-account/constants/Platform';
import { useAnalytics } from '#/packages/analytics';
import { useCreateAdAccountsMutation } from '#/packages/workspace/queries/useCreateAdAccountsMutation';
import { WorkspaceAdAccountRequest } from '#/packages/workspace/types/WorkspaceAdAccountRequest';
import { ExchangeRatesResponse } from '#/src/app/api/convert/route';
import httpClient from '#/src/libs/api/backendHttpClient';
import { useWorkspace } from '#/src/libs/session/workspace/useWorkspace';
import { WE_STARTED_SYNCING_YOUR_DATA } from '#/src/libs/userflow/userflowConfig';
import { fetchPreviousMonthSpend } from './utils/fetchPreviousMonthSpend';

const SPEND_THRESHOLD = 1000;

export const useDataSourcesSync = () => {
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
            qualified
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
          userflow.start(WE_STARTED_SYNCING_YOUR_DATA);
        }
      }
    },
    [syncAdAccount, analytics, connectedAccounts]
  );

  return { handleSubmit };
};
