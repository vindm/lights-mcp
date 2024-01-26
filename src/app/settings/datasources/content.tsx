'use client';
import React, { useCallback } from 'react';
import { Spinner } from '#/packages/ui';
import { useSyncAdAccounts } from '#/src/api/workspace';
import { useAdAccountsQuery } from '#/src/queries/useAdAccountsQuery';
import { DataSourceForm } from '#/src/components/workspace/DataSourceForm';
import { PageHeader } from '#/src/components/Page/PageHeader';

export function PageContent() {
  const { data, isLoading, isSuccess } = useAdAccountsQuery();
  const syncAdAccount = useSyncAdAccounts();

  const formHandler = useCallback((form: any) => {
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
