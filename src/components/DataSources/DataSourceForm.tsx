import React, { useCallback } from 'react';
import { ConnectAdAccountRequest, useCreateAdAccounts } from '#/src/api/workspace';
import { useAnalytics } from '#/src/app/analytics';
import { ConnectDataSourcesList } from '#/src/components/DataSources/ConnectDataSourcesList';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';

export function DataSourceForm() {
  const { data: adAccounts, isSuccess } = useAdAccountsQuery();
  const syncAdAccount = useCreateAdAccounts();
  const analytics = useAnalytics();

  const handleSubmit = useCallback(async (adAccounts: ConnectAdAccountRequest[]) => {
    if (adAccounts?.length) {
      await analytics.track('adAccount.create');
    }

    await syncAdAccount.mutateAsync(adAccounts);
  }, []);

  return isSuccess ? <ConnectDataSourcesList value={adAccounts} submit={handleSubmit} /> : null;
}
