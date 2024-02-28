'use client';
import React, { useCallback } from 'react';
import { Spinner } from '#/packages/ui';
import { useSyncAdAccounts } from '#/src/api/workspace';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';
import { PageHeader } from '#/src/components/Page/PageHeader';
import { useAnalytics } from '#/src/app/analytics';

export function PageContent() {
  const { data, isLoading, isSuccess } = useAdAccountsQuery();
  const syncAdAccount = useSyncAdAccounts();
  const analytics = useAnalytics();

  const formHandler = useCallback((form: any) => {
    if (form.adAccounts?.length) {
      analytics.track('adAccount.create');
    }
    return syncAdAccount.mutateAsync(form);
  }, []);

  return (
    <div className='h-screen bg-white'>
      <PageHeader title={'Data sources'} subtitle={'Manage data sources'} />
      {isLoading && <Spinner />}
      {isSuccess && <DataSourceForm formHandler={formHandler} adAccounts={data} />}
    </div>
  );
}
